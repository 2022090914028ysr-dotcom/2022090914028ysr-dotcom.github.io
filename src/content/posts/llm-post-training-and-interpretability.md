---
title: 大语言模型学习笔记：后训练与机制可解释性
published: 2026-12-11
description: "申请EPFL的project1的一些相关笔记"
tags: [LLM, Post-training, AI Alignment, Interpretability]
category: "大语言模型"
draft: false
---

## Crosscoder

通俗来说,普通的大模型测试是观察模型说了什么,而Crosscoder是试图研究模型内部为什么会产生这样的行为,以及训练中哪些特征发生了变化.

**Crosscoder(跨模型编码器)**是一种用来比较不同神经网络内部特征的工具.它属于**Mechanism Interpretability(机制可解释性,简称MI)**的领域.所谓机制可解释性,是人工智能领域的一个研究方向,试图通过分析神经网络内部的运算机制,理解模型为什么产生某种输出或者行为.简单来说,它希望对神经网络进行逆向工程(Reverse Engineering),把难以理解的黑盒模型变成一个能被人类理解的计算系统.

### Activation(激活值)

对于激活函数$a=\operatorname{ReLU}(z)$,a就是经过激活函数得到的激活值.

权重是模型在训练中得到的参数,通常在推理时会保持不变.而激活值则不同,模型处理某个输入时产生的内部数值,会随着输入变化.

### Autoencoder(自编码器)

Autoencoder本质上也是一种神经网络,由两部分组成:
- Encoder(编码器):提取输入的内部表示.
- Decoder(解码器):利用内部表示重建原始输入.

![alt text](../../../public/images/llm-post-training-and-interpretability/image.png)

它的训练目标是让重建结果尽可能接近原始输入:

$$
\hat{x}=\operatorname{Decoder}(\operatorname{Encoder}(x))
$$

上式可以理解为一个复合函数

$$
\mathcal{L}=\|x-\hat{x}\|^2
$$

上式就是一个损失函数

在解释性研究中,常常使用一种特殊的自编码器,叫做Sparse Autoencoder(SAE,稀疏自编码器).它不一定压缩维度,反而可以将混杂在神经元激活值中的信息分解为更多,但每次只有少量被激活的特征.

### Pre-training和Post-training

大语言模型训练流程图

![alt text](../../../public/images/llm-post-training-and-interpretability/image-1.png)

