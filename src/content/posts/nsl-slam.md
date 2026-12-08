---
title: NSL-SLAM基础知识
published: 2026-12-04
description: "Hello World!"
tags: [C++,视觉SLAM]
category: "论文阅读"
draft: false
---

## 结构光
结构光和双目视觉共享三角测量的几何基础.作者提到的"结构光的本质就是双目视觉",我认为他的观点基于他对结构光和双目视觉背后数学原理的观察.传统结构光可以将投影仪视为逆向摄像头,主动双目视觉则利用结构光改善图像匹配的可靠性.

### 被动双目视觉的局限性
对于被动双目视觉,左右摄像头各自拍下一张图片,寻找对应像素.

但如果拍摄的对象是空白的墙,该如何确定对应像素呢.我们可以将这种问题称为correspondence ambiguity(对应关系歧义).

### 结构光的处理方法
![alt text](image.png)
结构光相机不完全依赖自然纹理,而是主动投射特定的图案,例如红外散斑,然后根据对应关系计算深度.

## 三角测距公式 

$$
dZ=fB
$$

$$
Z=\frac{fB}{d}
$$

- $Z$:物体深度
- $f$：相机焦距
- $B$：基线长度
- $d$：视差（disparity）

这个公式背后是很基础的**相似三角形(similar triangles)**.

![alt text](image-2.png)

### 分别计算左右相机的成像位置

**左相机**

根据相似三角形有 $\frac{x_L}{f}=\frac{X}{Z}$ 

解得 $x_L=\frac{fX}{Z}$

**右相机**

右相机相对于左相机向右平移了基线B的长度.

引入向量,$\overrightarrow{LR}+\overrightarrow{RP'}=\overrightarrow{LP'}$.

故 $\|\overrightarrow{RP'}|=\overrightarrow{LP'}-\overrightarrow{LR}=X-B$

根据相似三角形,有 $\frac{x_R}{f}=\frac{X-B}{Z}$

解得 $x_R=\frac{fX-fB}{Z}$

### 计算视差

**视差(disparity)**的定义就是同一个空间点在左右图像中的横坐标之差.

$$
d=x_L-x_R
$$

将上面式子代入化简得

$$
d=\frac{fB}{Z}
$$

移项即可得

$$
Z=\frac{fB}{d}
$$

可以很明显的看出,深度Z和视差d是成反比的

### CNN


## Depth Anything V2

Depth Anything V2是一个**单目深度估计模型(Monocular Depth Estimation Model)**,所谓单目,就是只需要一张图片,不需要双目摄像头,也不需要结构光,就能够得到深度.

但问题是,它只有一个图像,没有基线B,也没有视差d,是怎么知道物体距离相机多远的呢?

答案是,他利用训练中得到的视觉规律进行计算.

例如:

- 被桌子遮挡的墙壁通常比桌子更远.
- 地板上的透视线可以提供远近关系.
- 物体的轮廓通常对应潜在的深度变化

这种从大量训练数据里学习得来的规律,叫做**视觉先验(Visual Prior)**,但这种推断不一定能得到准确的物理距离,比如一张照片中有一栋房子，你可能知道房子比前面的人更远，却很难仅凭照片确定房子距离你究竟是 20 米还是 30 米.

### 特征图

特征图记录的是神经网络从图像中提取的信息,深度图记录的是空间距离信息.

Depth Anything V2的计算过程可以抽象如下:

![alt text](image-3.png)

假设一个神经网络的计算过程为:

$$
F=Encoder(I)
$$

$$
D=Decoder(F)
$$

其中:
- I:输入图像
- F:网络提取的中间特征
- D:最终预测的深度图

作者需要F注入,而不需要D.他相当于借用了Depth Anything V2已经学习到的图像理解能力,而不是直接采用它的深度图.


### 特征注入(Feature Injection)

论文采用了**特征拼接(Contactation)**

假设原来的CNN提取出一个特征张量:

$$
F_{\mathrm{CNN}}\in\mathbb{R}^{64\times H\times W}
$$

Depth Anything V2 又提出一个经过尺寸对齐的特征张量:

$$
F_{\mathrm{DA}}\in\mathbb{R}^{128\times H\times W}
$$

那么可以通过通道维度拼接:

$$
F_{\mathrm{context}}=Contact(F_{\mathrm{CNN}},F_{\mathrm{DA}})
$$

得到:

$$
F_{\mathrm{context}}\in\mathbb{R}^{192\times H\times W}
$$

注:这里的通道数只是为了方便理解而举的例子,并非论文实际参数

```python
context = torch.cat(
    [cnn_features, da_features],
    dim=1
)
```

然后，将融合后的特征作为 RAFT-Stereo 迭代更新视差时的上下文输入

### 冻结(Frozen)
什么事冻结?

Depth Anything V2已经预训练过了.

训练NSL-SLAM的深度估计网络时,作者不再更新Depth Anything V2的参数,而是让它充当一个固定的特征提取器.而新的结构光深度估计网络则需要更新参数.

``` python
for param in depth_anything.parameters():
    param.requires_grad = False
```

这样做可以保留基础模型预训练时学到的知识，同时降低训练成本.

## 点云

**点云(point cloud)**就是一堆能表示物体的点.对于三维点云,每个点都有(X,Y,Z),可以表示空间中的一个点,如果将这些点画出来,我们将直观的看到物体的形状和轮廓.

## RAFT-Stereo

RAFT-Stereo是一个专门用于双目图像匹配,估计视差的深度学习模型.

![alt text](Snipaste_2026-12-08_11-40-07.png)

RAFT-Stereo就是专门负责解决$x_L$和$x_R$对应关系的问题的,进而得到视差d.

### 具体流程

①特征提取(Feature Extraction)

利用卷积神经网络(CNN),分别提取左右两张图像的特征.它不再仅仅比较像素的颜色或亮度,而是比较神经网络提取出来的特征向量.

②相关性计算(Correlattion)

计算左图像中的特征与右图像中候选位置特征的相似度.

③迭代优化(Iterative Refinement)

RAFT-Stereo并非简单的采用相似度最高的像素,而是利用GRU(一种循环神经网络结构),反复更新视差估计.每一轮都利用已有的视差估计,匹配信息和上下文特征,对当前结果进行修正.

数学上可以简单表示为:

$$
d_{t+1}=d_t+\Delta d_t
$$

其中$\Delta d_t$是神经网络预测的视差修正量.

