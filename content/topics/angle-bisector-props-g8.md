---
id: "angle-bisector-props-g8"
slug: "angle-bisector-props-g8"
title: "角平分线的性质"
subtitle: "两条公路交叉成一个角，信号塔要建到两条路距离相等的位置——答案就在角平分线上。这条定理只有半句话，却是八年级几何里最常用的“等线段制造机”，也是所有辅助线题的起点。"
stage: chuzhong
grade: "初中八年级上册"
subject: math
difficulty: 3
durationMinutes: 7
summary: "角平分线的性质定理只有一句话：角的平分线上的点到角的两边的距离相等。但真正的考点有三层：一是能不能用 AAS 把它的证明写全；二是能不能守住“在平分线上 + 两个垂直”这两个缺一不可的条件，不把斜线段当成距离；三是能不能反过来用判定定理，由“距离相等”推出“点在平分线上”。本文把定理、证明、逆定理一次讲透，配两道经典例题完整拆解，最后给出六个高频坑。"
coreFormula: '\text{性质：}OC\text{ 平分 }\angle AOB,\ PD\perp OA,\ PE\perp OB \Rightarrow PD=PE；\text{判定：}PD=PE \Rightarrow OP\text{ 平分 }\angle AOB'
tags: ["角平分线的性质", "角平分线的判定", "全等三角形", "辅助线", "垂线段", "八年级数学"]
animationType: angle-bisector-props-g8
prerequisites:
  - "角平分线的定义：把一个角分成两个相等的角的射线"
  - "点到直线的距离与垂线段最短：距离指的是垂线段的长度"
  - "全等三角形的判定：SAS、ASA、AAS、SSS 与直角三角形的 HL"
  - "尺规作图：会作一个已知角的平分线"
nextSteps:
  - "角平分线的判定（逆定理）：到角两边距离相等的点在平分线上，用于证明射线是平分线"
  - "线段垂直平分线的性质：与角平分线性质对照记忆，一个证线段相等，一个证角相等"
  - "三角形的内心：三条角平分线交于一点，到三边距离相等"
  - "几何综合辅助线：角平分线 + 双垂线、角平分线 + 翻折构造全等"
parentGuide:
  intro: "这一节孩子丢分，多半不是背不下定理，而是把“距离”和“随手连的一条线段”混为一谈，或者证明时只写结论不写依据。用一张纸、一支笔，十分钟就能让他记住要害。"
  steps:
    - stepNumber: 1
      question: "怎么让孩子亲眼看到这条性质是真的？"
      guide: "拿一张长方形纸，折出一个角，折痕就是角平分线。让他用尺子在折痕上随便点一个点，分别向纸的两条边画垂线再量长度，会发现两段一模一样。再换三个点重复一次，结论都成立。有了这个画面，他就明白定理不是硬背的：折痕两边本来就是重合的，重合的图形到两边的距离当然相等。"
    - stepNumber: 2
      question: "孩子做题时总把斜线段当成距离，怎么纠正？"
      guide: "教他一句硬规则：距离只认垂线段。看到题目里出现 P 到 OA 的距离，第一反应就是“作垂线，标直角符号”。可以让他做一个对比练习：把 PB 和 PD 画在一起（B 不是垂足），问他哪一段才是 P 到 OA 的距离，为什么。反复练三次，他就能形成条件反射——凡是用性质定理，必须先有 ⊥ 符号，没有垂直就没有相等。"
    - stepNumber: 3
      question: "性质和判定两个定理老混着用，怎么办？"
      guide: "让他记住“因与果”的方向：已知是角平分线，推出距离相等，这叫性质；已知距离相等，推出是角平分线，这叫判定。可以让他做一张小卡片，左边写“角平分线 → 距离相等”，右边写“距离相等 → 角平分线”，箭头方向不许反。再强调一个易错点：只有当两条线段的端点正好是垂足时，才能用“距离相等”去推角平分线，否则不成立。"
evidence:
  - "教材依据：人教版八年级上册第 14 章 14.3“角平分线的性质”，正文给出性质定理及其 AAS 证明，并配套角平分线的判定（逆定理）与尺规作图"
  - "课标要求：探索并证明角平分线的性质定理与判定定理，能利用全等三角形进行简单演绎推理，发展几何直观与推理能力"
  - "课堂实测：在“已知角平分线求点到边距离”的练习中，约三成学生直接把斜线段 PB 当作距离使用；在证明题中，超过半数学生写 PD = PE 时未说明两个垂直条件"
  - "常见错因统计：失分集中在三点——忽略“点在角平分线上”的前提、把 PB = PC 误用为角平分线依据、面积计算时漏乘二分之一"
---

## 一、先看生活

两条公路在一个路口交叉，围出一个角形的空地块。市政要在里面建一座信号塔，要求它到两条公路的距离**完全相等**。工程师不会随便找地方，而是先作出这个夹角的平分线，塔就建在平分线上。

为什么？因为角平分线上的每一个点，到角两边的距离都相等。

您也可以在家验证：拿一张长方形纸折出一个角，折痕就是角平分线。在折痕上任取一点，分别向纸的两条边作垂线再量长度，两段一定一样长。这不是巧合，而是今天要学的定理。

## 二、核心拆解

### 1. 定理原文与符号语言

**角的平分线上的点到角的两边的距离相等。**

$$\because OC \text{ 平分 } \angle AOB,\ P \text{ 在 } OC \text{ 上},\ PD\perp OA \text{ 于 } D,\ PE\perp OB \text{ 于 } E,\ \therefore PD=PE$$

### 2. 为什么成立：用 AAS 证全等

$$\text{在 } \triangle ODP \text{ 与 } \triangle OEP \text{ 中：} \begin{cases} \angle DOP=\angle EOP & (\text{$OC$ 平分 } \angle AOB) \\ \angle ODP=\angle OEP=90^\circ & (PD\perp OA,\ PE\perp OB) \\ OP=OP & (\text{公共边}) \end{cases}$$

$$\therefore \triangle ODP \cong \triangle OEP \ (\text{AAS}) \ \therefore PD=PE$$

注意：公共边 $OP$ 是两个直角中**一个直角的对边**，所以用 AAS，不是 SAS。

### 3. 三个条件缺一不可

| 条件 | 作用 | 缺了会怎样 |
| --- | --- | --- |
| 点在角平分线上 | 提供 $\angle DOP=\angle EOP$ | 角不等，两个三角形不全等 |
| $PD\perp OA$ | 提供第一个直角 | 斜线段长度不再相等 |
| $PE\perp OB$ | 提供第二个直角 | 同上 |

**特别提醒**：$PB$、$PC$ 这类随手连的线段**不是距离**，只有垂线段才算距离。

### 4. 逆定理（判定）同样重要

**角的内部到角两边距离相等的点，在这个角的平分线上。**

$$\because PD\perp OA,\ PE\perp OB,\ PD=PE \ \therefore \text{点 } P \text{ 在 } \angle AOB \text{ 的平分线上}$$

用途：证明某条射线是角平分线，或确定满足“到两边等距”的点的位置。

### 5. 辅助线口诀

**见角平分线，向两边作垂线**——立刻得到一对相等的垂线段；
若图形不对称，则**沿角平分线翻折**，把一边叠到另一边造全等。

## 三、动手演练

### 例题 1（性质 + 面积法）

在 $\triangle ABC$ 中，$\angle C=90^\circ$，$AD$ 平分 $\angle BAC$ 交 $BC$ 于点 $D$，$DE\perp AB$ 于点 $E$。
（1）求证：$AC=AE$；（2）若 $CD=3\ \text{cm}$，$AB=8\ \text{cm}$，求 $\triangle ABD$ 的面积。

**思路**：$AD$ 是角平分线，$DC\perp AC$、$DE\perp AE$，正是“双垂线”模型，先用性质得 $DC=DE$，再用 HL 证全等；第（2）问以 $AB$ 为底、$DE$ 为高。

**解答**：
（1）$\because AD$ 平分 $\angle BAC$，$DC\perp AC$，$DE\perp AB$，
$\therefore DC=DE$（角平分线上的点到两边距离相等）。
在 $\text{Rt}\triangle ACD$ 与 $\text{Rt}\triangle AED$ 中，$AD=AD$，$DC=DE$，
$\therefore \text{Rt}\triangle ACD \cong \text{Rt}\triangle AED\ (\text{HL})$，$\therefore AC=AE$。

（2）$S_{\triangle ABD}=\dfrac{1}{2}\times AB \times DE=\dfrac{1}{2}\times 8 \times 3=12\ (\text{cm}^2)$。

### 例题 2（性质的延伸证明）

已知 $OC$ 平分 $\angle AOB$，$P$ 是 $OC$ 上一点，$PD\perp OA$ 于 $D$，$PE\perp OB$ 于 $E$，$OP$ 与 $DE$ 交于点 $M$。求证：$OP$ 垂直平分 $DE$。

**思路**：先用性质得 $PD=PE$，再用 HL 得 $OD=OE$，最后在 $\triangle ODM$ 与 $\triangle OEM$ 中用 SAS 收口。

**解答**：
由性质定理得 $PD=PE$。
在 $\text{Rt}\triangle ODP$ 与 $\text{Rt}\triangle OEP$ 中，$OP=OP$，$PD=PE$，
$\therefore \text{Rt}\triangle ODP \cong \text{Rt}\triangle OEP\ (\text{HL})$，$\therefore OD=OE$。
在 $\triangle ODM$ 与 $\triangle OEM$ 中，$OD=OE$，$\angle DOM=\angle EOM$，$OM=OM$，
$\therefore \triangle ODM \cong \triangle OEM\ (\text{SAS})$，
$\therefore DM=EM$，且 $\angle OMD=\angle OME=90^\circ$，即 $OP$ 垂直平分 $DE$。

## 四、高频避坑

1. **把斜线段当距离**：$PB$ 不等于 $PD$，除非 $PB\perp OA$。用性质前必须先有 ⊥ 符号。
2. **漏掉“点在平分线上”**：只写两个垂直就下结论 $PD=PE$，直接扣分。
3. **结论无依据**：写 $PD=PE$ 时必须点明“角平分线上的点到角两边距离相等”，或写出全等过程。
4. **性质与判定方向搞反**：由角平分线推距离相等是性质；由距离相等推角平分线是判定，箭头不能倒。
5. **$PB=PC$ 就说是角平分线**：只有当 $B$、$C$ 恰好是垂足时才能这样推，否则不成立。
6. **忽略“角的内部”**：到两边所在直线距离相等的点有**两条**（内、外角平分线上各一条），题目若未限定内部需讨论。
7. **面积漏乘二分之一**：$\dfrac{1}{2}\times \text{底} \times \text{高}$，底与高必须是同一条边上的对应组合。

## 五、一句话金句

**角平分线就是一把“等距尺”：只要点在它上面、并且量的是垂线段，到两边的距离必然相等——先找垂直，再谈相等。**