---
title: LaTeX 数学公式语法速查表
published: 2026-12-07
description: 常用 LaTeX 数学公式、数学符号及矩阵的输入方法汇总。
tags: [LaTeX, Markdown, 数学]
category: 工具
draft: false
---

## 1. 公式的基本写法

LaTeX 数学公式在 Markdown 中有两种显示方式：

- 行内公式：使用 `$...$`，例如 $E=mc^2$。
- 独立公式：使用 `$$...$$`，单独居中显示。

例如：

$$
E=mc^2
$$

## 2. 基础运算

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 加法 | `a+b` | $a+b$ |
| 减法 | `a-b` | $a-b$ |
| 乘法 | `a\times b` | $a\times b$ |
| 点乘 | `a\cdot b` | $a\cdot b$ |
| 除法 | `a\div b` | $a\div b$ |
| 分数 | `\frac{a}{b}` | $\frac{a}{b}$ |
| 平方根 | `\sqrt{x}` | $\sqrt{x}$ |
| n 次根 | `\sqrt[n]{x}` | $\sqrt[n]{x}$ |
| 正负号 | `\pm` | $\pm$ |
| 负正号 | `\mp` | $\mp$ |
| 阶乘 | `n!` | $n!$ |
| 绝对值 | `\lvert x\rvert` | $\lvert x\rvert$ |
| 无穷大 | `\infty` | $\infty$ |

## 3. 上标与下标

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 平方 | `x^2` | $x^2$ |
| 多字符上标 | `x^{n+1}` | $x^{n+1}$ |
| 下标 | `x_i` | $x_i$ |
| 多字符下标 | `x_{ij}` | $x_{ij}$ |
| 同时使用 | `x_i^2` | $x_i^2$ |
| 一撇 | `p'` | $p'$ |
| 两撇 | `p''` | $p''$ |
| 转置 | `A^T` | $A^T$ |
| 逆矩阵 | `A^{-1}` | $A^{-1}$ |
| 平均值 | `\bar{x}` | $\bar{x}$ |
| 估计值 | `\hat{x}` | $\hat{x}$ |
| 波浪线 | `\tilde{x}` | $\tilde{x}$ |
| 上方一点 | `\dot{x}` | $\dot{x}$ |
| 上方两点 | `\ddot{x}` | $\ddot{x}$ |

注意：当上标或下标包含多个字符时，需要使用花括号 `{}` 将其包裹。

## 4. 关系符号

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 等于 | `=` | $=$ |
| 不等于 | `\neq` | $\neq$ |
| 大于 | `>` | $>$ |
| 小于 | `<` | $<$ |
| 大于等于 | `\geq` | $\geq$ |
| 小于等于 | `\leq` | $\leq$ |
| 约等于 | `\approx` | $\approx$ |
| 恒等于 | `\equiv` | $\equiv$ |
| 正比于 | `\propto` | $\propto$ |
| 相似或同阶 | `\sim` | $\sim$ |
| 远大于 | `\gg` | $\gg$ |
| 远小于 | `\ll` | $\ll$ |
| 垂直 | `\perp` | $\perp$ |
| 平行 | `\parallel` | $\parallel$ |

## 5. 希腊字母

| 名称 | 小写 | 显示 | 大写 | 显示 |
| --- | --- | --- | --- | --- |
| Alpha | `\alpha` | $\alpha$ | `A` | $A$ |
| Beta | `\beta` | $\beta$ | `B` | $B$ |
| Gamma | `\gamma` | $\gamma$ | `\Gamma` | $\Gamma$ |
| Delta | `\delta` | $\delta$ | `\Delta` | $\Delta$ |
| Epsilon | `\epsilon` | $\epsilon$ | `E` | $E$ |
| Zeta | `\zeta` | $\zeta$ | `Z` | $Z$ |
| Eta | `\eta` | $\eta$ | `H` | $H$ |
| Theta | `\theta` | $\theta$ | `\Theta` | $\Theta$ |
| Iota | `\iota` | $\iota$ | `I` | $I$ |
| Kappa | `\kappa` | $\kappa$ | `K` | $K$ |
| Lambda | `\lambda` | $\lambda$ | `\Lambda` | $\Lambda$ |
| Mu | `\mu` | $\mu$ | `M` | $M$ |
| Nu | `\nu` | $\nu$ | `N` | $N$ |
| Xi | `\xi` | $\xi$ | `\Xi` | $\Xi$ |
| Omicron | `o` | $o$ | `O` | $O$ |
| Pi | `\pi` | $\pi$ | `\Pi` | $\Pi$ |
| Rho | `\rho` | $\rho$ | `P` | $P$ |
| Sigma | `\sigma` | $\sigma$ | `\Sigma` | $\Sigma$ |
| Tau | `\tau` | $\tau$ | `T` | $T$ |
| Upsilon | `\upsilon` | $\upsilon$ | `\Upsilon` | $\Upsilon$ |
| Phi | `\phi` | $\phi$ | `\Phi` | $\Phi$ |
| Chi | `\chi` | $\chi$ | `X` | $X$ |
| Psi | `\psi` | $\psi$ | `\Psi` | $\Psi$ |
| Omega | `\omega` | $\omega$ | `\Omega` | $\Omega$ |

部分希腊字母的大写形式与拉丁字母形状相同，因此可以直接使用对应的拉丁字母。

常见变体：

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| Epsilon | `\varepsilon` | $\varepsilon$ |
| Theta | `\vartheta` | $\vartheta$ |
| Phi | `\varphi` | $\varphi$ |
| Rho | `\varrho` | $\varrho$ |
| Sigma | `\varsigma` | $\varsigma$ |

## 6. 集合与逻辑

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 属于 | `x\in A` | $x\in A$ |
| 不属于 | `x\notin A` | $x\notin A$ |
| 子集 | `A\subset B` | $A\subset B$ |
| 子集或相等 | `A\subseteq B` | $A\subseteq B$ |
| 并集 | `A\cup B` | $A\cup B$ |
| 交集 | `A\cap B` | $A\cap B$ |
| 差集 | `A\setminus B` | $A\setminus B$ |
| 空集 | `\varnothing` | $\varnothing$ |
| 自然数集 | `\mathbb{N}` | $\mathbb{N}$ |
| 整数集 | `\mathbb{Z}` | $\mathbb{Z}$ |
| 有理数集 | `\mathbb{Q}` | $\mathbb{Q}$ |
| 实数集 | `\mathbb{R}` | $\mathbb{R}$ |
| 复数集 | `\mathbb{C}` | $\mathbb{C}$ |
| 任意 | `\forall` | $\forall$ |
| 存在 | `\exists` | $\exists$ |
| 不存在 | `\nexists` | $\nexists$ |
| 逻辑与 | `\land` | $\land$ |
| 逻辑或 | `\lor` | $\lor$ |
| 逻辑非 | `\neg` | $\neg$ |
| 因为 | `\because` | $\because$ |
| 所以 | `\therefore` | $\therefore$ |
| 推出 | `\Rightarrow` | $\Rightarrow$ |
| 当且仅当 | `\Leftrightarrow` | $\Leftrightarrow$ |

## 7. 三角函数与常用函数

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 正弦 | `\sin\theta` | $\sin\theta$ |
| 余弦 | `\cos\theta` | $\cos\theta$ |
| 正切 | `\tan\theta` | $\tan\theta$ |
| 反正切 | `\arctan x` | $\arctan x$ |
| 对数 | `\log_a x` | $\log_a x$ |
| 自然对数 | `\ln x` | $\ln x$ |
| 指数函数 | `e^x` | $e^x$ |
| 最大值 | `\max(x,y)` | $\max(x,y)$ |
| 最小值 | `\min(x,y)` | $\min(x,y)$ |
| 最优解 | `\arg\min_x f(x)` | $\arg\min_x f(x)$ |
| 角度 | `90^\circ` | $90^\circ$ |
| 自定义函数 | `\operatorname{softmax}(x)` | $\operatorname{softmax}(x)$ |

## 8. 微积分

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 极限 | `\lim_{x\to0}f(x)` | $\displaystyle \lim_{x\to0}f(x)$ |
| 一阶导数 | `\frac{dy}{dx}` | $\frac{dy}{dx}$ |
| 二阶导数 | `\frac{d^2y}{dx^2}` | $\frac{d^2y}{dx^2}$ |
| 偏导数 | `\frac{\partial f}{\partial x}` | $\frac{\partial f}{\partial x}$ |
| 梯度 | `\nabla f` | $\nabla f$ |
| 拉普拉斯算子 | `\nabla^2 f` | $\nabla^2 f$ |
| 不定积分 | `\int f(x)\,dx` | $\displaystyle \int f(x)\,dx$ |
| 定积分 | `\int_a^b f(x)\,dx` | $\displaystyle \int_a^b f(x)\,dx$ |
| 二重积分 | `\iint_D f(x,y)\,dx\,dy` | $\displaystyle \iint_D f(x,y)\,dx\,dy$ |
| 三重积分 | `\iiint_V f\,dV` | $\displaystyle \iiint_V f\,dV$ |
| 环路积分 | `\oint_C f(z)\,dz` | $\displaystyle \oint_C f(z)\,dz$ |
| 求和 | `\sum_{i=1}^n x_i` | $\displaystyle \sum_{i=1}^n x_i$ |
| 连乘 | `\prod_{i=1}^n x_i` | $\displaystyle \prod_{i=1}^n x_i$ |

## 9. 向量与线性代数

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 向量 | `\vec{v}` | $\vec{v}$ |
| 粗体向量 | `\mathbf{v}` | $\mathbf{v}$ |
| 粗斜体向量 | `\boldsymbol{v}` | $\boldsymbol{v}$ |
| 有向线段 | `\overrightarrow{AB}` | $\overrightarrow{AB}$ |
| 单位向量 | `\hat{v}` | $\hat{v}$ |
| 向量内积 | `\vec{a}\cdot\vec{b}` | $\vec{a}\cdot\vec{b}$ |
| 向量叉积 | `\vec{a}\times\vec{b}` | $\vec{a}\times\vec{b}$ |
| 向量的模 | `\lVert\mathbf{v}\rVert` | $\lVert\mathbf{v}\rVert$ |
| L2 范数 | `\lVert\mathbf{v}\rVert_2` | $\lVert\mathbf{v}\rVert_2$ |
| 转置 | `\mathbf{A}^{T}` | $\mathbf{A}^{T}$ |
| 逆矩阵 | `\mathbf{A}^{-1}` | $\mathbf{A}^{-1}$ |
| 行列式 | `\det(A)` | $\det(A)$ |
| 矩阵的秩 | `\operatorname{rank}(A)` | $\operatorname{rank}(A)$ |
| 矩阵的迹 | `\operatorname{tr}(A)` | $\operatorname{tr}(A)$ |
| 特征值方程 | `A\mathbf{v}=\lambda\mathbf{v}` | $A\mathbf{v}=\lambda\mathbf{v}$ |
| 向量空间 | `\mathbf{x}\in\mathbb{R}^n` | $\mathbf{x}\in\mathbb{R}^n$ |

## 10. 矩阵

矩阵中使用 `&` 分隔列，使用 `\\` 分隔行。

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 无括号矩阵 | `\begin{matrix}a&b\\c&d\end{matrix}` | $\begin{matrix}a&b\\c&d\end{matrix}$ |
| 圆括号矩阵 | `\begin{pmatrix}a&b\\c&d\end{pmatrix}` | $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ |
| 方括号矩阵 | `\begin{bmatrix}a&b\\c&d\end{bmatrix}` | $\begin{bmatrix}a&b\\c&d\end{bmatrix}$ |
| 行列式 | `\begin{vmatrix}a&b\\c&d\end{vmatrix}` | $\begin{vmatrix}a&b\\c&d\end{vmatrix}$ |
| 列向量 | `\begin{pmatrix}x\\y\\z\end{pmatrix}` | $\begin{pmatrix}x\\y\\z\end{pmatrix}$ |

例如，三维空间中的绕 Z 轴旋转矩阵：

```latex
$$
R_z(\theta)=
\begin{bmatrix}
\cos\theta & -\sin\theta & 0\\
\sin\theta & \cos\theta & 0\\
0 & 0 & 1
\end{bmatrix}
$$
```

$$
R_z(\theta)=
\begin{bmatrix}
\cos\theta & -\sin\theta & 0\\
\sin\theta & \cos\theta & 0\\
0 & 0 & 1
\end{bmatrix}
$$

## 11. 概率论与数理统计

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 概率 | `P(A)` | $P(A)$ |
| 条件概率 | `P(A\mid B)` | $P(A\mid B)$ |
| 数学期望 | `\mathbb{E}[X]` | $\mathbb{E}[X]$ |
| 方差 | `\operatorname{Var}(X)` | $\operatorname{Var}(X)$ |
| 协方差 | `\operatorname{Cov}(X,Y)` | $\operatorname{Cov}(X,Y)$ |
| 正态分布 | `X\sim\mathcal{N}(\mu,\sigma^2)` | $X\sim\mathcal{N}(\mu,\sigma^2)$ |
| 独立性 | `X\perp\!\!\!\perp Y` | $X\perp\!\!\!\perp Y$ |
| 组合数 | `\binom{n}{k}` | $\binom{n}{k}$ |
| 样本均值 | `\bar{x}` | $\bar{x}$ |

贝叶斯公式：

$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}
$$

## 12. 箭头

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 左箭头 | `\leftarrow` | $\leftarrow$ |
| 右箭头 | `\rightarrow` | $\rightarrow$ |
| 双向箭头 | `\leftrightarrow` | $\leftrightarrow$ |
| 长右箭头 | `\longrightarrow` | $\longrightarrow$ |
| 映射 | `\mapsto` | $\mapsto$ |
| 趋近于 | `x\to0` | $x\to0$ |
| 带文字的箭头 | `\xrightarrow{f}` | $\xrightarrow{f}$ |
| 上箭头 | `\uparrow` | $\uparrow$ |
| 下箭头 | `\downarrow` | $\downarrow$ |

## 13. 括号与省略号

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 圆括号 | `(x+y)` | $(x+y)$ |
| 方括号 | `[x+y]` | $[x+y]$ |
| 花括号 | `\{x,y\}` | $\{x,y\}$ |
| 尖括号 | `\langle x,y\rangle` | $\langle x,y\rangle$ |
| 自动调整括号大小 | `\left(\frac{a}{b}\right)` | $\left(\frac{a}{b}\right)$ |
| 下取整 | `\lfloor x\rfloor` | $\lfloor x\rfloor$ |
| 上取整 | `\lceil x\rceil` | $\lceil x\rceil$ |
| 底部省略号 | `\ldots` | $\ldots$ |
| 居中省略号 | `\cdots` | $\cdots$ |
| 垂直省略号 | `\vdots` | $\vdots$ |
| 对角省略号 | `\ddots` | $\ddots$ |

## 14. 多行公式与方程组

### 多行公式对齐

使用 `aligned` 环境，并在需要对齐的位置添加 `&`。

```latex
$$
\begin{aligned}
d &= x_L-x_R\\
  &= \frac{fX}{Z}-\frac{f(X-B)}{Z}\\
  &= \frac{fB}{Z}
\end{aligned}
$$
```

$$
\begin{aligned}
d &= x_L-x_R\\
  &= \frac{fX}{Z}-\frac{f(X-B)}{Z}\\
  &= \frac{fB}{Z}
\end{aligned}
$$

### 方程组

```latex
$$
\begin{cases}
x+y=3\\
2x-y=0
\end{cases}
$$
```

$$
\begin{cases}
x+y=3\\
2x-y=0
\end{cases}
$$

### 分段函数

```latex
$$
f(x)=
\begin{cases}
x^2, & x\geq0\\
-x, & x<0
\end{cases}
$$
```

$$
f(x)=
\begin{cases}
x^2, & x\geq0\\
-x, & x<0
\end{cases}
$$

## 15. 字体与公式排版

| 类型 | LaTeX 写法 | 显示效果 |
| --- | --- | --- |
| 默认数学字体 | `ABC` | $ABC$ |
| 粗体 | `\mathbf{ABC}` | $\mathbf{ABC}$ |
| 粗斜体 | `\boldsymbol{ABC}` | $\boldsymbol{ABC}$ |
| 正体 | `\mathrm{ABC}` | $\mathrm{ABC}$ |
| 花体 | `\mathcal{ABC}` | $\mathcal{ABC}$ |
| 双线字体 | `\mathbb{ABC}` | $\mathbb{ABC}$ |
| 打字机字体 | `\mathtt{ABC}` | $\mathtt{ABC}$ |
| 普通文本 | `\text{Hello World}` | $\text{Hello World}$ |
| 下划线 | `\underline{x+y}` | $\underline{x+y}$ |
| 上横线 | `\overline{AB}` | $\overline{AB}$ |
| 上方注释 | `\overset{!}{=}` | $\overset{!}{=}$ |
| 下方括注 | `\underbrace{a+b}_{s}` | $\underbrace{a+b}_{s}$ |
| 红色文字 | `\color{red}{x}` | $\color{red}{x}$ |
| 小空格 | `a\,b` | $a\,b$ |
| 大空格 | `a\quad b` | $a\quad b$ |

## 16. 参考资料

- [KaTeX Supported Functions](https://katex.org/docs/supported)
- [KaTeX Support Table](https://katex.org/docs/support_table)
- [Detexify — 手写识别 LaTeX 数学符号](https://detexify.kirelabs.org/classify.html)
