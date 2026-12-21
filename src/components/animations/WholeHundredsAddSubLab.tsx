'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Problem {
  label: string;
  num1: number;
  num2: number;
  op: '+' | '-';
  answer: number;
  unitName: '千' | '百' | '十';
  count1: number;
  count2: number;
  simpleOp: string;
  resultCount: number;
  step1Detail: string;
  tip: string;
  isMixed?: boolean;
}

const PROBLEMS: Problem[] = [
  {
    label: '1000+2000',
    num1: 1000,
    num2: 2000,
    op: '+',
    answer: 3000,
    unitName: '千',
    count1: 1,
    count2: 2,
    simpleOp: '1 + 2 = 3',
    resultCount: 3,
    step1Detail: '把两个数都看成「几个千」',
    tip: '1个千 + 2个千 = 3个千 = 3000（末尾3个0不变）',
  },
  {
    label: '2000−1000',
    num1: 2000,
    num2: 1000,
    op: '-',
    answer: 1000,
    unitName: '千',
    count1: 2,
    count2: 1,
    simpleOp: '2 − 1 = 1',
    resultCount: 1,
    step1Detail: '把两个数都看成「几个千」',
    tip: '2个千 − 1个千 = 1个千 = 1000',
  },
  {
    label: '80+50',
    num1: 80,
    num2: 50,
    op: '+',
    answer: 130,
    unitName: '十',
    count1: 8,
    count2: 5,
    simpleOp: '8 + 5 = 13',
    resultCount: 13,
    step1Detail: '把两个数都看成「几个十」',
    tip: '8个十 + 5个十 = 13个十 = 130（满10个十进1个百！）',
  },
  {
    label: '130−50',
    num1: 130,
    num2: 50,
    op: '-',
    answer: 80,
    unitName: '十',
    count1: 13,
    count2: 5,
    simpleOp: '13 − 5 = 8',
    resultCount: 8,
    step1Detail: '把130看成13个十，50看成5个十',
    tip: '13个十 − 5个十 = 8个十 = 80',
  },
  {
    label: '900+600',
    num1: 900,
    num2: 600,
    op: '+',
    answer: 1500,
    unitName: '百',
    count1: 9,
    count2: 6,
    simpleOp: '9 + 6 = 15',
    resultCount: 15,
    step1Detail: '把两个数都看成「几个百」',
    tip: '9个百 + 6个百 = 15个百 = 1500（满10个百进1个千！）',
  },
  {
    label: '1300−500',
    num1: 1300,
    num2: 500,
    op: '-',
    answer: 800,
    unitName: '百',
    count1: 13,
    count2: 5,
    simpleOp: '13 − 5 = 8',
    resultCount: 8,
    step1Detail: '把1300看成13个百，500看成5个百',
    tip: '13个百 − 5个百 = 8个百 = 800',
  },
  {
    label: '3000+400（易错）',
    num1: 3000,
    num2: 400,
    op: '+',
    answer: 3400,
    unitName: '百',
    count1: 30,
    count2: 4,
    simpleOp: '30 + 4 = 34',
    resultCount: 34,
    step1Detail: '单位不同不能直接3+4！3000=30个百，再加4个百',
    tip: '30个百 + 4个百 = 34个百 = 3400（绝不是7000！）',
    isMixed: true,
  },
];

const UNIT_STYLE: Record<'千' | '百' | '十', { fill: string; stroke: string; badge: string }> = {
  千: { fill: '#8b5cf6', stroke: '#5b21b6', badge: '1千' },
  百: { fill: '#3b82f6', stroke: '#1d4ed8', badge: '1百' },
  十: { fill: '#f97316', stroke: '#c2410c', badge: '1十' },
};

const STEP_LABELS = ['第1步：看原题', '第2步：换单位口算', '第3步：揭晓答案'];

function TokenChip({
  x,
  y,
  w,
  h,
  text,
  fill,
  stroke,
  crossed,
  dimmed,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  fill: string;
  stroke: string;
  crossed?: boolean;
  dimmed?: boolean;
}) {
  return (
    <g opacity={dimmed ? 0.45 : 1}>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text
        x={x + w / 2}
        y={y + h / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={w >= 54 ? 12 : 11}
        fontWeight={800}
        fill="#ffffff"
      >
        {text}
      </text>
      {crossed && (
        <>
          <line x1={x + 4} y1={y + 4} x2={x + w - 4} y2={y + h - 4} stroke="#ef4444" strokeWidth={3} strokeLinecap="round" />
          <line x1={x + w - 4} y1={y + 4} x2={x + 4} y2={y + h - 4} stroke="#ef4444" strokeWidth={3} strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

/** 在指定矩形内整齐排布至多 15 个计数卡片（超过 15 个时按 10 合 1 大捆显示，绝不溢出） */
function renderTokensInBox(
  count: number,
  unit: '千' | '百' | '十',
  boxX: number,
  boxY: number,
  boxW: number,
  colorOverride?: { fill: string; stroke: string },
  crossLast = 0
) {
  const st = colorOverride || UNIT_STYLE[unit];

  // 大于 16 个时，每 10 个合为 1 张大捆卡（例如 30个百 = 3张「10个百」）
  if (count > 16) {
    const tens = Math.floor(count / 10);
    const rem = count % 10;
    const items: { label: string; isTen: boolean }[] = [];
    for (let i = 0; i < tens; i++) items.push({ label: `10个${unit}`, isTen: true });
    for (let i = 0; i < rem; i++) items.push({ label: `1${unit}`, isTen: false });
    const cols = Math.min(items.length, Math.floor((boxW - 16) / 68));
    return items.map((it, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = boxX + 12 + col * 68;
      const y = boxY + row * 38;
      return (
        <TokenChip
          key={`${it.label}-${i}`}
          x={x}
          y={y}
          w={it.isTen ? 60 : 42}
          h={30}
          text={it.label}
          fill={it.isTen ? '#7c3aed' : st.fill}
          stroke={it.isTen ? '#4c1d95' : st.stroke}
        />
      );
    });
  }

  const chipW = 34;
  const chipH = 28;
  const gapX = 6;
  const gapY = 8;
  const maxCols = Math.max(1, Math.floor((boxW - 16) / (chipW + gapX)));
  return Array.from({ length: count }, (_, i) => {
    const col = i % maxCols;
    const row = Math.floor(i / maxCols);
    const x = boxX + 12 + col * (chipW + gapX);
    const y = boxY + row * (chipH + gapY);
    const isCrossed = crossLast > 0 && i >= count - crossLast;
    return (
      <TokenChip
        key={i}
        x={x}
        y={y}
        w={chipW}
        h={chipH}
        text={`1${unit}`}
        fill={st.fill}
        stroke={st.stroke}
        crossed={isCrossed}
        dimmed={isCrossed}
      />
    );
  });
}

export default function WholeHundredsAddSubLab() {
  const [probIdx, setProbIdx] = useState(4); // 默认 900 + 600
  const [step, setStep] = useState(0);
  const prob = PROBLEMS[probIdx];

  const selectProb = (idx: number) => {
    setProbIdx(idx);
    setStep(0);
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#0284c7" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#0369a1' }}>整百、整千数加减法 · 计数单位转化实验室</span>
        <button className={styles.controlBtn} onClick={() => setStep(0)}>
          <RotateCcw size={14} /> 重播本题
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Top equation & step bar */}
          <rect x={20} y={14} width={680} height={50} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.6} />
          <text x={180} y={45} textAnchor="middle" fontSize={24} fontWeight={900} fill="#1e3a8a" fontFamily="'Courier New', monospace">
            {`${prob.num1} ${prob.op === '-' ? '−' : '+'} ${prob.num2} = ${step === 2 ? prob.answer : '?'}`}
          </text>
          {STEP_LABELS.map((lb, idx) => {
            const active = step === idx;
            const bx = 345 + idx * 116;
            return (
              <g key={lb} onClick={() => setStep(idx)} style={{ cursor: 'pointer' }}>
                <rect
                  x={bx}
                  y={24}
                  width={110}
                  height={30}
                  rx={8}
                  fill={active ? '#2563eb' : '#ffffff'}
                  stroke={active ? '#1d4ed8' : '#cbd5e1'}
                  strokeWidth={1.4}
                />
                <text
                  x={bx + 55}
                  y={43}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={700}
                  fill={active ? '#ffffff' : '#475569'}
                >
                  {lb}
                </text>
              </g>
            );
          })}

          {/* Middle visualization area (y=78..280) */}
          {step === 0 && (
            <g>
              {/* Left number box */}
              <rect x={20} y={80} width={316} height={192} rx={12} fill="#ffffff" stroke="#93c5fd" strokeWidth={1.8} />
              <text x={178} y={104} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1d4ed8">
                {prob.isMixed ? `${prob.num1} = 3个千（也是 30个百）` : `${prob.num1} = ${prob.count1} 个${prob.unitName}`}
              </text>
              {prob.isMixed
                ? renderTokensInBox(3, '千', 28, 124, 300)
                : renderTokensInBox(prob.count1, prob.unitName, 28, 120, 300)}

              {/* Operator circle */}
              <circle cx={360} cy={176} r={18} fill={prob.op === '+' ? '#2563eb' : '#ef4444'} />
              <text x={360} y={177} textAnchor="middle" dominantBaseline="central" fontSize={22} fontWeight={900} fill="#ffffff">
                {prob.op === '-' ? '−' : '+'}
              </text>

              {/* Right number box */}
              <rect x={384} y={80} width={316} height={192} rx={12} fill="#ffffff" stroke="#fdba74" strokeWidth={1.8} />
              <text x={542} y={104} textAnchor="middle" fontSize={15} fontWeight={800} fill="#c2410c">
                {`${prob.num2} = ${prob.count2} 个${prob.unitName}`}
              </text>
              {renderTokensInBox(prob.count2, prob.unitName, 392, 120, 300, { fill: '#f59e0b', stroke: '#b45309' })}
            </g>
          )}

          {step === 1 && (
            <g>
              <rect x={20} y={80} width={680} height={44} rx={10} fill="#f0fdf4" stroke="#86efac" strokeWidth={1.6} />
              <text x={360} y={107} textAnchor="middle" fontSize={15} fontWeight={800} fill="#166534">
                {`✨ 转化魔法：${prob.step1Detail} → 先算 ${prob.simpleOp}`}
              </text>

              <rect x={20} y={134} width={680} height={140} rx={12} fill="#ffffff" stroke="#fde047" strokeWidth={1.8} />
              <text x={360} y={156} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#92400e">
                {prob.op === '+'
                  ? `合并同一单位：${prob.count1}个${prob.unitName} + ${prob.count2}个${prob.unitName} = ${prob.resultCount}个${prob.unitName}`
                  : `从 ${prob.count1}个${prob.unitName} 中划掉 ${prob.count2}个${prob.unitName}（红叉部分），还剩 ${prob.resultCount}个${prob.unitName}`}
              </text>

              {renderTokensInBox(
                prob.op === '+' ? prob.resultCount : prob.count1,
                prob.unitName,
                30,
                172,
                660,
                undefined,
                prob.op === '-' ? prob.count2 : 0
              )}
            </g>
          )}

          {step === 2 && (
            <g>
              <rect x={20} y={80} width={680} height={194} rx={14} fill="#ecfdf5" stroke="#34d399" strokeWidth={2.2} />
              <text x={360} y={120} textAnchor="middle" fontSize={30} fontWeight={900} fill="#065f46" fontFamily="'Courier New', monospace">
                {`${prob.num1} ${prob.op === '-' ? '−' : '+'} ${prob.num2} = ${prob.answer}`}
              </text>
              <rect x={90} y={142} width={540} height={46} rx={10} fill="#ffffff" stroke="#6ee7b7" strokeWidth={1.4} />
              <text x={360} y={170} textAnchor="middle" fontSize={16} fontWeight={800} fill="#047857">
                {`${prob.count1}个${prob.unitName} ${prob.op === '-' ? '−' : '+'} ${prob.count2}个${prob.unitName} = ${prob.resultCount}个${prob.unitName} = ${prob.answer}`}
              </text>
              <text x={360} y={220} textAnchor="middle" fontSize={14} fontWeight={700} fill="#0f766e">
                {`✅ 添 0 校验：计数单位是「${prob.unitName}」，在 ${prob.resultCount} 后面添上 ${prob.unitName === '千' ? 3 : prob.unitName === '百' ? 2 : 1} 个 0 → ${prob.answer}`}
              </text>
              {prob.op === '+' && prob.resultCount >= 10 && !prob.isMixed && (
                <text x={360} y={252} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b45309">
                  {`🎉 进位提醒：满 10 个${prob.unitName} 进 1 个${prob.unitName === '百' ? '千' : '百'}，位数多了一位哦！`}
                </text>
              )}
              {prob.isMixed && (
                <text x={360} y={252} textAnchor="middle" fontSize={13} fontWeight={700} fill="#dc2626">
                  ⚠️ 避坑记住：千位和百位不能直接相加，统一成「百」才不会算成 7000！
                </text>
              )}
            </g>
          )}

          {/* Bottom formula & rule card */}
          <rect x={20} y={292} width={680} height={112} rx={12} fill="#fffbeb" stroke="#fcd34d" strokeWidth={1.6} />
          <text x={40} y={318} fontSize={13} fontWeight={800} fill="#92400e">
            🔑 口算转化秘诀
          </text>
          <text x={40} y={346} fontSize={15} fontWeight={700} fill="#1e293b">
            {prob.tip}
          </text>
          <rect x={40} y={362} width={640} height={30} rx={8} fill="#fef3c7" />
          <text x={360} y={381} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#b45309">
            三步口诀：① 统一计数单位（几个十/百/千） → ② 转化成20以内加减 → ③ 按单位添回对应的0！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PROBLEMS.map((p, idx) => (
            <button
              key={p.label}
              className={`${styles.controlBtn} ${probIdx === idx ? styles.controlBtnActive : ''}`}
              onClick={() => selectProb(idx)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {STEP_LABELS.map((lb, idx) => (
            <button
              key={lb}
              className={`${styles.controlBtn} ${step === idx ? styles.controlBtnActive : ''}`}
              onClick={() => setStep(idx)}
            >
              {lb}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
