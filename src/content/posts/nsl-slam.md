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

## Depth Anything V2
