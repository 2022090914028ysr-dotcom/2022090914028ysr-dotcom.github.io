---
title: 论文笔记｜大语言模型如何失对齐与重新对齐
published: 2026-12-22
description: "精读 The Art of (Mis)alignment，探究后训练中的微调方法如何影响大语言模型的安全对齐，以及如何恢复模型的安全性。"
tags: [LLM,AI安全,对齐,微调]
category: "论文阅读"
draft: false
---

# 研究背景和前置知识

## 对齐和微调

假设一个大模型的全部参数记作 $\theta$ 

经过预训练后,我们得到:

$$
\theta_{\text{pretrained}}
$$

然后,对该模型进行安全对齐训练.经过计算Loss,反向传播和梯度下降,更新模型的参数,得到:

$$
\theta_{\text{aligned}}
$$

这时模型学会了识别有害请求,拒绝不安全的问题等行为.注意,这些行为是训练出来的,而不是程序员写死的.它不同于传统软件中的硬编码规则.

此时我们继续进行微调,假设我们想让模型更擅长数学.于是我们拿出数据集,在已对齐的模型上继续训练.

梯度下降的更新公式为:

$$
\theta_{\text{new}}
=
\theta_{\text{aligned}}
-
\eta\nabla_\theta L_{\text{math}}
$$

## 

