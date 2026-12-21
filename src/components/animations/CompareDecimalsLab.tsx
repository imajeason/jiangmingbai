'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DecPair {
  label: string;
  a: number;
  b: number;
  aRaw: string;
  bRaw: string;
  aPad: string;
  bPad: string;
  op: '>' | '<' | '=';
  winCol: number; // 0=个位, 2=十分位, 3=百分位, -1=完全相等
  tip: string;
}

const PAIRS: DecPair[] = [
  {
    label: '1.2 vs 0.9',
    a: 1.2,
    b: 0.9,
    aRaw: '1.2',
    bRaw: '0.9',
    aPad: '1.20',
    bPad: '0.90',
    op: '>',
    winCol: 0,
    tip: '先比整数部分：1 > 0，直接胜出！不用再看后面的小数！',
  },
  {
    label: '1.2 vs 1.1',
    a: 1.2,
    b: 1.1,
    aRaw: '1.2',
    bRaw: '1.1',
    aPad: '1.20',
    bPad: '1.10',
    op: '>',
    winCol: 2,
    tip: '整数部分都是 1，再比十分位：2 > 1，所以 1.2 > 1.1！',
  },
  {
    label: '0.9 vs 0.85（易错）',
    a: 0.9,
    b: 0.85,
    aRaw: '0.9',
    bRaw: '0.85',
    aPad: '0.90',
    bPad: '0.85',
    op: '>',
    winCol: 2,
    tip: '补 0 对齐变成 0.90 vs 0.85，十分位 9 > 8！位数多不代表大！',
  },
  {
    label: '3.05 vs 3.5',
    a: 3.05,
    b: 3.5,
    aRaw: '3.05',
    bRaw: '3.5',
    aPad: '3.05',
    bPad: '3.50',
    op: '<',
    winCol: 2,
    tip: '整数都是 3，十分位 0 < 5，百分位再大也没用！所以 3.05 < 3.5！',
  },
  {
    label: '2.4 vs 2.40',
    a: 2.4,
    b: 2.4,
    aRaw: '2.4',
    bRaw: '2.40',
    aPad: '2.40',
    bPad: '2.40',
    op: '=',
    winCol: -1,
    tip: '小数的末尾添上 0 或去掉 0，小数的大小完全不变！',
  },
];

const COL_LABELS = ['个位', '小数点', '十分位', '百分位'];
const COL_X = [250, 330, 410, 490];

function splitToCols(s: string): string[] {
  const [intPart, decPart = ''] = s.split('.');
  return [intPart, '.', decPart[0] ?? '', decPart[1] ?? ''];
}

export default function CompareDecimalsLab() {
  const [idx, setIdx] = useState(2); // 默认展示最易错的 0.9 vs 0.85
  const [pad, setPad] = useState(true);
  const p = PAIRS[idx];
  const dispA = pad ? p.aPad : p.aRaw;
  const dispB = pad ? p.bPad : p.bRaw;
  const colsA = splitToCols(dispA);
  const colsB = splitToCols(dispB);

  const maxV = Math.max(p.a, p.b, 1);
  const barW = (v: number) => Math.max(12, Math.round((v / maxV) * 380));

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#16a34a" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#166534' }}>小数的大小比较 · 逐位对齐领奖台</span>
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#64748b', fontWeight: 600 }}>
          第 {idx + 1} / {PAIRS.length} 组
        </span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Winning column highlight behind cards */}
          {p.winCol >= 0 && (
            <rect
              x={COL_X[p.winCol] - 34}
              y={14}
              width={68}
              height={146}
              rx={10}
              fill="#fef9c3"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="6 3"
            />
          )}

          {/* Column headers */}
          {COL_LABELS.map((lb, i) => (
            <g key={lb}>
              <rect
                x={COL_X[i] - 28}
                y={22}
                width={56}
                height={28}
                rx={7}
                fill={i === p.winCol ? '#f59e0b' : '#e2e8f0'}
              />
              <text
                x={COL_X[i]}
                y={41}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={800}
                fill={i === p.winCol ? '#ffffff' : '#334155'}
              >
                {lb}
              </text>
            </g>
          ))}

          {/* Row A */}
          <text x={194} y={86} textAnchor="end" fontSize={15} fontWeight={800} fill="#2563eb">
            小数 A
          </text>
          {colsA.map((ch, i) => {
            const isAddedZero = pad && i === 3 && p.aRaw.split('.')[1]?.length === 1;
            return (
              <g key={`a-${i}`}>
                <rect
                  x={COL_X[i] - 26}
                  y={62}
                  width={52}
                  height={38}
                  rx={8}
                  fill={isAddedZero ? '#dcfce7' : '#dbeafe'}
                  stroke={isAddedZero ? '#22c55e' : '#60a5fa'}
                  strokeWidth={1.6}
                />
                <text
                  x={COL_X[i]}
                  y={88}
                  textAnchor="middle"
                  fontSize={22}
                  fontWeight={900}
                  fill={i === 1 ? '#dc2626' : isAddedZero ? '#15803d' : '#1e3a8a'}
                >
                  {ch}
                </text>
              </g>
            );
          })}

          {/* Row B */}
          <text x={194} y={136} textAnchor="end" fontSize={15} fontWeight={800} fill="#ea580c">
            小数 B
          </text>
          {colsB.map((ch, i) => {
            const isAddedZero = pad && i === 3 && p.bRaw.split('.')[1]?.length === 1;
            return (
              <g key={`b-${i}`}>
                <rect
                  x={COL_X[i] - 26}
                  y={112}
                  width={52}
                  height={38}
                  rx={8}
                  fill={isAddedZero ? '#dcfce7' : '#ffedd5'}
                  stroke={isAddedZero ? '#22c55e' : '#fb923c'}
                  strokeWidth={1.6}
                />
                <text
                  x={COL_X[i]}
                  y={138}
                  textAnchor="middle"
                  fontSize={22}
                  fontWeight={900}
                  fill={i === 1 ? '#dc2626' : isAddedZero ? '#15803d' : '#9a3412'}
                >
                  {ch}
                </text>
              </g>
            );
          })}

          {/* Winner column tag */}
          <text x={556} y={88} fontSize={12.5} fontWeight={800} fill="#b45309">
            {p.winCol >= 0 ? `← 在「${COL_LABELS[p.winCol]}」分出胜负！` : '← 每一位都完全相等！'}
          </text>

          {/* Horizontal length bars */}
          <rect x={36} y={176} width={648} height={96} rx={12} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.5} />
          <text x={56} y={200} fontSize={12.5} fontWeight={700} fill="#64748b">
            📏 直观长度条对比（同一把尺子）
          </text>
          <text x={136} y={229} textAnchor="end" fontSize={15} fontWeight={800} fill="#1d4ed8">
            {dispA}
          </text>
          <rect x={152} y={211} width={barW(p.a)} height={24} rx={6} fill="#3b82f6" />
          <text x={136} y={259} textAnchor="end" fontSize={15} fontWeight={800} fill="#c2410c">
            {dispB}
          </text>
          <rect x={152} y={241} width={barW(p.b)} height={24} rx={6} fill="#f97316" />

          {/* Result badge */}
          <rect
            x={160}
            y={288}
            width={400}
            height={52}
            rx={14}
            fill={p.op === '=' ? '#dcfce7' : '#fef3c7'}
            stroke={p.op === '=' ? '#22c55e' : '#f59e0b'}
            strokeWidth={2}
          />
          <text x={360} y={322} textAnchor="middle" fontSize={28} fontWeight={900} fill="#1e293b">
            {`${dispA}  ${p.op}  ${dispB}`}
          </text>

          {/* Bottom rule banner */}
          <rect x={36} y={354} width={648} height={54} rx={10} fill="#f0fdf4" stroke="#86efac" strokeWidth={1.5} />
          <text x={360} y={376} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#166534">
            {`💡 ${p.tip}`}
          </text>
          <text x={360} y={397} textAnchor="middle" fontSize={12} fontWeight={700} fill="#15803d">
            口诀：先比整数部分 → 再比十分位 → 依次往后比（小数点对齐，可补 0 占位）！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PAIRS.map((item, i) => (
            <button
              key={item.label}
              className={`${styles.controlBtn} ${i === idx ? styles.controlBtnActive : ''}`}
              onClick={() => setIdx(i)}
            >
              {item.label}
            </button>
          ))}
          <button
            className={`${styles.controlBtn} ${pad ? styles.controlBtnActive : ''}`}
            onClick={() => setPad((v) => !v)}
          >
            {pad ? '✅ 已补 0 对齐' : '补 0 对齐'}
          </button>
        </div>
      </div>
    </div>
  );
}
