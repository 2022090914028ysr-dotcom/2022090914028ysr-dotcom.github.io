---
title: 里程计基础知识
published: 2026-12-26
description: "从机器人运动估计出发，理解里程计、累积误差及RF2O与Cartographer之间的关系"
tags: [SLAM, Odometry, RF2O, Cartographer]
category: "SLAM"
draft: false
---


## 思考

1.为什么需要里程计?

因为机器人的实际运动和我们发出的控制指令不一定一致,因此需要根据传感器观测估计自身的相对运动.我们可以很清晰的区分里程计和定位,定位是"根据连续观测,我们现在移动了多少",而定位是"根据已有的环境地图,我现在在哪".需要注意的是,里程计通常会产生累积误差.

2.为什么里程计会产生积累误差?





## RF2O

RF2O的全称是 **Range Flow-based 2D Odometry,即基于距离流的二维里程计** .

