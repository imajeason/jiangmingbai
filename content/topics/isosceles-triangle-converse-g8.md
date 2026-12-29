---
id: "isosceles-triangle-converse-g8"
slug: "isosceles-triangle-converse-g8"
title: "等腰三角形的判定"
subtitle: "工人师傅检验三角形钢板是不是等腰，常常不量腰长，只量两个角——两个角一样大，腰就一定一样长。这一节要学的就是「等角对等边」，以及几何里最值钱的一个模型：角平分线加平行线，必出等腰三角形。"
stage: chuzhong
grade: "初中八年级上册"
subject: math
difficulty: 3
durationMinutes: 7
summary: "等腰三角形的判定定理只有一句话：如果一个三角形有两个角相等，那么这两个角所对的边也相等，简称等角对等边。真正的考点有三层：一是能不能说清它为什么成立（作顶角平分线，用 AAS 证全等）；二是能不能分清它和性质定理「等边对等角」的方向差别，并且只在同一个三角形里使用；三是能不能一眼识别「角平分线 + 平行线 ⇒ 等腰」这个黄金组合，并用它证明线段和差。本文把定理、证明、模型、书写模板全部讲透，再用两道经典例题完整拆解。"
coreFormula: '\angle B=\angle C \Rightarrow AB=AC；\text{角平分线}+\text{平行线}\Rightarrow\text{等腰三角形}'
tags: ["等腰三角形的判定", "等角对等边", "角平分线", "平行线内错角", "线段和差", "八年级"]
animationType: isosceles-triangle-converse-g8
prerequisites:
  - "平行线的性质：两直线平行，内错角相等、同位角相等"
  - "角平分线的定义：把一个大角分成两个相等的角"
  - "全等三角形的判定 AAS：两角及其中一角的对边相等"
  - "等腰三角形的性质：等边对等角、三线合一"
nextSteps:
  - "等边三角形的判定：三个角都等于 60°，或有一个角是 60° 的等腰三角形"
  - "角平分线的性质定理：角平分线上的点到角两边距离相等"
  - "线段垂直平分线的性质与判定：到两端距离相等的点在线段的垂直平分线上"
  - "含 30° 角的直角三角形：斜边等于 30° 角所对直角边的 2 倍"
parentGuide:
  intro: "这一节孩子最容易犯两个错：一是把两个不同三角形里的等角硬凑成等腰，二是看见角平分线和平行线只会写「内错角相等」，不知道下一步该干什么。在家用一个纸条打结的实验，十分钟就能让孩子记住这个模型。"
  steps:
    - stepNumber: 1
      question: "怎么让孩子记住「等角对等边」只能在一个三角形里用？"
      guide: "给他一句硬规矩：用之前先喊出三角形名字。让他把证明写成固定三行——第一行写「在 △BDE 中」，第二行写两个相等的角，第三行写「所以 EB = ED（等角对等边）」。第一行不写，就算结论对也要扣分。每天做两道，逼他养成先点名再动手的习惯，跨三角形乱用的毛病就断了。"
    - stepNumber: 2
      question: "角平分线加平行线这个模型，怎么讲一遍就忘不掉？"
      guide: "拿一条长方形纸条，随意打一个结再压平，重叠的部分一定是一个等腰三角形。让他自己找理由：纸条两条边是平行的，折痕与两边相交形成内错角，所以两个底角相等，于是两腰相等。做完这个实验再告诉他口诀：见平分，找平行；平行出内错，内错配等角，等角就出等腰。"
    - stepNumber: 3
      question: "证明线段和差（比如 MN = BM + CN）孩子无从下手怎么办？"
      guide: "教他一个固定动作：把长线段拆成两段，分别去找和它们相等的短线段。看见角平分线和平行线，就在两个小三角形里各证一次等腰，得到 MD = MB、ND = NC，再把 MN = MD + DN 代换过去。让他把「拆—证两次等腰—代换」写成三步清单，遇到同类题照着套。"
evidence:
  - "教材依据：八年级上册「等腰三角形」一节，等腰三角形的判定定理（等角对等边）为正文核心内容，配套例题含角平分线与平行线组合的证明题"
  - "课标要求：能运用三角形的判定定理进行简单演绎推理，体会从性质到判定的逆向思考，发展几何直观与推理能力"
  - "课堂实测：在「角平分线加平行线」的练习中，约六成学生只能写出内错角相等，接不上角平分线得到的等角；另有三成学生把两个不同三角形中的等角直接当成等腰使用"
  - "常见错因统计：证明题失分集中在未指明所在三角形、漏写「等角对等边」这一步依据，以及把判定与性质定理的方向写反"
---

## 一、先看生活

拿一条长方形纸条，随意打一个结，再把结压平——重叠的部分永远是一个等腰三角形。

不是巧合。纸条的上下两条边是**平行**的，打结后两条折边与纸条边缘相交，由平行立刻得到内错角相等；这两个角正好落在同一个三角形里，于是两腰必然相等。

工厂里检验三角形钢板也是同样的思路：师傅不量腰长，只用量角器量两个角，两个角一样大，就判定这块钢板是等腰的。

**由角相等，推出边相等**——这就是等腰三角形的判定定理。

## 二、核心拆解

### 1. 定理原文与符号语言

**等角对等边**：如果一个三角形有两个角相等，那么这两个角所对的边也相等。

$$\text{在 }\triangle ABC\text{ 中，}\because \angle B=\angle C,\ \therefore AB=AC\ (\text{等角对等边})$$

注意 $\angle B$ 所对的边是 $AC$，$\angle C$ 所对的边是 $AB$，**角与边必须一一对应**。

### 2. 它为什么成立（一句话证明）

作 $\angle BAC$ 的平分线 $AD$，交 $BC$ 于点 $D$。

在 $\triangle ABD$ 与 $\triangle ACD$ 中：$\angle BAD=\angle CAD$（作图），$\angle B=\angle C$（已知），$AD=AD$（公共边），由 **AAS** 得 $\triangle ABD\cong\triangle ACD$，所以 $AB=AC$。

> 提醒：作**底边上的高或中线**时，得到的是「边边角」，不能直接判全等，所以标准证法优先作**顶角平分线**。

### 3. 判定与性质，方向千万别搞反

| | 条件 | 结论 | 名字 |
|---|---|---|---|
| 性质 | 两边相等 | 两角相等 | 等边对等角 |
| 判定 | 两角相等 | 两边相等 | **等角对等边** |

已知「边」去推「角」用性质；已知「角」去推「边」用判定。

### 4. 黄金模型：角平分线 + 平行线 ⇒ 等腰三角形

只要题目里同时出现**角平分线**和**平行线**，立刻找等腰：

$$\text{平行}\Rightarrow\text{内错角相等};\quad \text{平分}\Rightarrow\text{两角相等};\quad \therefore\text{两角相等}\Rightarrow\text{等腰}$$

**识别口诀**：见平分，找平行；等角一凑，等腰就出。等腰的那个交点就是「角平分线与平行线的交点」，两腰是从这个交点出发的两条线段。

### 5. 标准书写模板（三行法）

$$\begin{aligned}&\because DE\parallel BC,\ \therefore \angle EDB=\angle DBC;\\ &\because BD\ \text{平分}\ \angle ABC,\ \therefore \angle EBD=\angle DBC;\\ &\therefore \text{在}\triangle BDE\ \text{中},\ \angle EBD=\angle EDB,\ \therefore EB=ED.\end{aligned}$$

## 三、动手演练

### 例题 1：模型基础题

在 $\triangle ABC$ 中，$BD$ 平分 $\angle ABC$ 交 $AC$ 于点 $D$，过点 $D$ 作 $DE\parallel BC$，交 $AB$ 于点 $E$。
（1）求证：$\triangle BDE$ 是等腰三角形；（2）若 $\angle ABC=70^\circ$，求 $\angle BED$ 的度数。

**思路**：题目同时给了「角平分线」和「平行线」，黄金模型直接触发。要证 $EB=ED$，只需在 $\triangle BDE$ 中找出两个相等的角：一个由平行线的内错角提供，一个由角平分线提供。

**解答**：
（1）$\because DE\parallel BC$，$\therefore \angle EDB=\angle DBC$（两直线平行，内错角相等）。
$\because BD$ 平分 $\angle ABC$，$\therefore \angle EBD=\angle DBC$。
$\therefore \angle EBD=\angle EDB$。
在 $\triangle BDE$ 中，由等角对等边，得 $EB=ED$，即 $\triangle BDE$ 是等腰三角形。

（2）$\angle EBD=\dfrac{1}{2}\times 70^\circ=35^\circ$，同理 $\angle EDB=35^\circ$。
在 $\triangle BDE$ 中，$\angle BED=180^\circ-35^\circ-35^\circ=110^\circ$。

### 例题 2：线段和差拓展题

在 $\triangle ABC$ 中，$\angle ABC$ 的平分线 $BD$ 与 $\angle ACB$ 的平分线 $CD$ 交于点 $D$，过点 $D$ 作 $MN\parallel BC$，分别交 $AB$、$AC$ 于点 $M$、$N$。
求证：$MN=BM+CN$；若 $BM=3\ \text{cm}$，$CN=4\ \text{cm}$，求 $MN$ 的长。

**思路**：长线段 $MN$ 被点 $D$ 拆成 $MD$ 与 $DN$，那就分别去证 $MD=BM$、$DN=CN$——在两个小三角形里各用一次黄金模型即可。

**解答**：
$\because BD$ 平分 $\angle ABC$，$\therefore \angle MBD=\angle DBC$；
$\because MN\parallel BC$，$\therefore \angle MDB=\angle DBC$；
$\therefore \angle MBD=\angle MDB$，在 $\triangle MBD$ 中由等角对等边得 $MD=BM$。
同理，由 $CD$ 平分 $\angle ACB$ 与 $MN\parallel BC$，得 $\angle NCD=\angle DCB=\angle NDC$，所以 $ND=CN$。
$\therefore MN=MD+DN=BM+CN$。
当 $BM=3\ \text{cm}$、$CN=4\ \text{cm}$ 时，$MN=3+4=7\ \text{cm}$。

## 四、高频避坑

1. **跨三角形乱用**：两个相等的角分别待在两个不同的三角形里，不能直接说等腰。必须先确认它们同属一个三角形，并写出「在 △XXX 中」。
2. **判定与性质写反**：已知两边相等去说两角相等，那是「等边对等角」（性质），不是判定。
3. **漏写依据**：只写 $\angle EBD=\angle EDB$，$\therefore EB=ED$，不写「等角对等边」，扣分。
4. **找错腰**：模型中的等腰三角形，顶点是角平分线与平行线的交点，两腰是从该交点出发的两条线段，别把平行线段当成腰。
5. **提前用三线合一**：还没证明是等腰，就写「底边上的高也是中线」，属于循环论证。
6. **等角对等边 ≠ 等边三角形**：两个角相等只能得等腰；三个角都是 $60^\circ$ 才是等边。

## 五、一句话金句

**等角对等边，认角不认边；角平分线碰上平行线，等腰三角形自己就长出来。**