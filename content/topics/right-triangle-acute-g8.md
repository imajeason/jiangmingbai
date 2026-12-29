---
id: "right-triangle-acute-g8"
slug: "right-triangle-acute-g8"
title: "直角三角形的两个锐角互余"
subtitle: "梯子斜靠墙，梯脚与地面张开 65°，不用量角器也能说出梯子与墙面的夹角是 25°——这就是“直角三角形两锐角互余”。它还能再送一把万能钥匙：直角三角形斜边上画一条高，立刻冒出两对相等的角，考试最爱考。"
stage: chuzhong
grade: "初中八年级上册"
subject: math
difficulty: 2
durationMinutes: 7
summary: "直角三角形是最“省条件”的图形：只要认出有一个角是 90°，另外两个锐角的和就自动锁死为 90°。本文先讲清符号记法 Rt△ABC 与直角顶点怎么标，再给出性质（两锐角互余）与它的逆命题（有两角互余即为直角三角形），最后攻克高频模型“双垂直（母子直角三角形）”：Rt△ABC 中 CD⊥AB，用同角的余角相等一次推出 ∠ACD = ∠B、∠BCD = ∠A。两道经典例题完整拆解，外加五个高频坑。"
coreFormula: '\text{Rt}\triangle ABC\ \text{中}\ \angle C=90^\circ\Rightarrow\angle A+\angle B=90^\circ;\ \text{同角的余角相等}'
tags: ["直角三角形", "两锐角互余", "Rt三角形记法", "双垂直模型", "八年级"]
animationType: right-triangle-acute-g8
prerequisites:
  - "三角形内角和等于 180°，会用 180° 减去已知角求第三个角"
  - "余角与补角的定义：两角之和为 90° 叫互余，之和为 180° 叫互补"
  - "垂线与垂直符号：会读懂 CD⊥AB 于 D 表示 ∠ADC = ∠BDC = 90°"
  - "简单一元一次方程：会解 x + 2x = 90 这类方程"
nextSteps:
  - "含 30° 角的直角三角形：30° 角所对直角边等于斜边的一半"
  - "勾股定理及其逆定理：直角三角形三边关系 a² + b² = c²"
  - "相似三角形：双垂直模型本质是三个三角形两两相似，可继续学射影定理"
  - "角平分线与垂直平分线的综合证明题"
parentGuide:
  intro: "这一节内容不多，但孩子容易在“互余还是互补”“哪个角等于哪个角”上翻车。您只要用一张纸画一个直角三角形，十分钟就能把这三件事讲透。"
  steps:
    - stepNumber: 1
      question: "怎么让孩子一次分清互余和互补？"
      guide: "让他记两个手势：两只手掌心相对合成一个直角（90°）叫互余，两只手张开成一条直线（180°）叫互补。再让他自己举三个例子：30° 与 60° 互余、45° 与 45° 互余、110° 与 70° 互补。特别强调一句：互余的两个角必须都是锐角，直角加锐角永远不是 90°。这一句能挡住一半的错解。"
    - stepNumber: 2
      question: "Rt△ABC 这个符号怎么读、直角顶点标在哪里？"
      guide: "告诉他 Rt 是英文 right triangle 的缩写，直角三角形必须带这个前缀，读作“直角三角形 ABC”。写题时的规范格式是两行：第一行“在 Rt△ABC 中”，第二行“∠C = 90°”。让他专门练一个习惯：题目只说“直角三角形”没标顶点时，自己先画图、把直角顶点标成 C，再动笔算。不标直角就开算，是这一节最常见的失分起点。"
    - stepNumber: 3
      question: "双垂直模型里角总是配错，怎么办？"
      guide: "教他一个笨但极稳的办法：画完图后，把图上三个直角全部标上小方块。然后只问自己一句话——“这个角和谁共用同一个角？”∠ACD 与 ∠B 都跟 ∠A 凑成 90°，所以 ∠ACD = ∠B；∠BCD 与 ∠A 都跟 ∠B 凑成 90°，所以 ∠BCD = ∠A。让他每天默画一次这个图、默写这两条结论，连做五天。考试时看到“斜边上的高”，就能条件反射直接搬角，省下整整两分钟。"
evidence:
  - "教材依据：八年级上册“13.3 直角三角形”一节，给出直角三角形的符号记法 Rt△ABC，并明确“直角三角形的两个锐角互余”及其判定“有两个角互余的三角形是直角三角形”"
  - "课标要求：能利用三角形内角和进行简单推理与计算，体会性质与判定的互逆关系，发展几何直观与推理能力"
  - "课堂实测：在“双垂直”模型练习中，约四成学生把 ∠ACD 写成等于 ∠A（正确应为 ∠ACD = ∠B），说明“同角的余角相等”只背了口诀、没落到图上"
  - "课堂实测：约两成学生在求角时把“互余”当成“互补”，列出 ∠A + ∠B = 180° 的错误方程，属于概念性失分，可通过手势与对比训练快速纠正"
---

## 一、先看生活

装修师傅把木梯斜靠在墙上，梯脚与地面张开 $65^\circ$。老师傅不用量角器就能报出：梯子与墙面的夹角是 $25^\circ$。

为什么这么神？因为梯子、墙面、地面围成了一个三角形，墙与地面垂直，那个角是 $90^\circ$，剩下两个角就是它的两个锐角，和必然是 $90^\circ$：

$$90^\circ - 65^\circ = 25^\circ$$

人字屋梁、斜拉桥的钢索、无障碍坡道的支撑杆，全是同一个套路。**只要认出“有一个角是直角”，另外两个角就被自动锁死**——这是初中几何里最便宜、最好用的“免费条件”。

## 二、核心拆解

### 1. 符号记法：Rt△ABC

直角三角形要加前缀 **Rt**（right triangle 的缩写），记作 $\text{Rt}\triangle ABC$，读作“直角三角形 ABC”。而且必须交代清楚谁是直角，规范写法是两行：

$$\text{在 Rt}\triangle ABC\text{ 中，}\angle C = 90^\circ$$

习惯上把直角顶点标为 $C$。只写 $\triangle ABC$ 却不声明直角，等于把条件丢在门外。

### 2. 性质：两个锐角互余

三角形内角和是 $180^\circ$。若 $\angle C = 90^\circ$，则

$$\angle A + \angle B = 180^\circ - 90^\circ = 90^\circ$$

这就是**直角三角形的两个锐角互余**。注意：互余只发生在**两个锐角之间**，直角与锐角相加不可能是 $90^\circ$。

### 3. 判定：逆命题同样成立

$$\angle A + \angle B = 90^\circ \Rightarrow \angle C = 180^\circ - 90^\circ = 90^\circ$$

即**有两个角互余的三角形是直角三角形**。性质与判定是一对互逆命题：一个用来“由直角求角”，一个用来“由角证直角”，证明某角是直角时它非常好用。

### 4. 万能钥匙：同角的余角相等

若 $\angle 1 + \angle 2 = 90^\circ$，且 $\angle 1 + \angle 3 = 90^\circ$，则 $\angle 2 = \angle 3$。下面这个高频模型，全部秘密就在这一句。

### 5. 高频模型：双垂直（母子直角三角形）

在 $\text{Rt}\triangle ABC$ 中，$\angle ACB = 90^\circ$，$CD \perp AB$ 于 $D$。图上出现**三个直角**（$\angle ACB$、$\angle ADC$、$\angle BDC$），所以叫“双垂直”。

- 在 $\text{Rt}\triangle ACD$ 中：$\angle ACD + \angle A = 90^\circ$
- 在 $\text{Rt}\triangle ABC$ 中：$\angle B + \angle A = 90^\circ$

两式右边同为 $90^\circ$，左边都含 $\angle A$，由同角的余角相等立刻得到：

$$\angle ACD = \angle B,\qquad \angle BCD = \angle A$$

**口诀：高线一分，角就换人。** $\angle ACD$ 不配 $\angle A$，配的是 $\angle B$；$\angle BCD$ 配的是 $\angle A$。判断方法只有一条：看谁和它共用同一个角。

## 三、动手演练

### 例题 1（性质 + 方程）

在 $\text{Rt}\triangle ABC$ 中，$\angle C = 90^\circ$，$\angle A$ 是 $\angle B$ 的 2 倍，求 $\angle A$、$\angle B$。

**思路**：直角已知 → 两锐角互余 → 和为 $90^\circ$；再用倍数关系设未知数列方程。

**解答**：设 $\angle B = x^\circ$，则 $\angle A = x \times 2 = 2x^\circ$（每份数 $x$ × 份数 $2$ = 总数 $2x$）。

由两锐角互余：

$$x + 2x = 90 \Rightarrow 3x = 90 \Rightarrow x = 30$$

所以 $\angle B = 30^\circ$，$\angle A = 60^\circ$。

**检验**：$60^\circ + 30^\circ = 90^\circ$ ✓，三角之和 $90^\circ + 90^\circ = 180^\circ$ ✓。

### 例题 2（双垂直模型）

在 $\text{Rt}\triangle ABC$ 中，$\angle ACB = 90^\circ$，$CD \perp AB$ 于 $D$，$\angle B = 32^\circ$。求 $\angle A$、$\angle ACD$、$\angle BCD$。

**思路**：图上三个直角，每个都能用一次互余；再用“同角的余角相等”直接搬角。

**解答**：

1. 在 $\text{Rt}\triangle ABC$ 中：$\angle A = 90^\circ - \angle B = 90^\circ - 32^\circ = 58^\circ$。
2. 在 $\text{Rt}\triangle BCD$ 中：$\angle BCD = 90^\circ - \angle B = 58^\circ$，恰好等于 $\angle A$。
3. 在 $\text{Rt}\triangle ACD$ 中：$\angle ACD = 90^\circ - \angle A = 90^\circ - 58^\circ = 32^\circ$，恰好等于 $\angle B$。

**自检**：$\angle ACD + \angle BCD = 32^\circ + 58^\circ = 90^\circ = \angle ACB$ ✓。

把结论练成条件反射：见 $CD \perp AB$，马上写 $\angle ACD = \angle B$、$\angle BCD = \angle A$，不必再逐步算。

## 四、高频避坑

1. **互余互补混为一谈**：互余和为 $90^\circ$（两个锐角），互补和为 $180^\circ$。列方程前先把“和是多少”写在草稿上。
2. **写 Rt△ 不标直角**：只写 $\triangle ABC$ 就动笔，容易把直角安到 $A$ 上。规范两行：在 $\text{Rt}\triangle ABC$ 中，$\angle C = 90^\circ$。
3. **配对配错**：把 $\angle ACD = \angle A$（错），正确是 $\angle ACD = \angle B$。记住“共用同一个角才配对”。
4. **说“直角三角形任意两角和为 90°”**：必须是两个**锐角**，直角加锐角不是 $90^\circ$。
5. **用判定时漏前提**：必须是**同一个三角形**的两个内角互余，才能推出第三个角是直角；两个不相干的角互余说明不了任何事。

## 五、一句话金句

**直角一定，两锐角之和必为 90°；斜边上一高，两对角自动相等——见直角想互余，见高线找余角。**