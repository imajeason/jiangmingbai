'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface DivisionPair {
  title: string;
  icon: string;
  total: number;
  groups: number;
  perGroup: number;
  leftQ: string;
  leftContainer: string;
  leftUnit: string;
  rightQ: string;
  rightUnit: string;
  mnemonic: string;
}

const PAIRS: DivisionPair[] = [
  {
    title: '装粽子',
    icon: '🫔',
    total: 15,
    groups: 3,
    perGroup: 5,
    leftQ: '15个粽子平均放3个笼屉，每笼几个？',
    leftContainer: '笼',
    leftUnit: '个',
    rightQ: '15个粽子每笼放5个，要几个笼屉？',
    rightUnit: '个',
    mnemonic: '三五十五',
  },
  {
    title: '分铅笔',
    icon: '✏️',
    total: 12,
    groups: 4,
    perGroup: 3,
    leftQ: '12支铅笔平均分给4人，每人几支？',
    leftContainer: '人',
    leftUnit: '支',
    rightQ: '12支铅笔每人分3支，能分给几人？',
    rightUnit: '人',
    mnemonic: '三四十二',
  },
  {
    title: '插花朵',
    icon: '🌸',
    total: 18,
    groups: 3,
    perGroup: 6,
    leftQ: '18朵花平均插在3个花瓶，每瓶几朵？',
    leftContainer: '瓶',
    leftUnit: '朵',
    rightQ: '18朵花每瓶插6朵，要几个花瓶？',
    rightUnit: '个',
    mnemonic: '三六十八',
  },
];

export default function BasicDivisionAppLab() {
  const [idx, setIdx] = useState(0);
  const [showAns, setShowAns] = useState(true);
  const d = PAIRS[idx];

  const renderGroupBoxes = (
    cardX: number,
    cardW: number,
    numBoxes: number,
    itemsPerBox: number,
    isDashed: boolean,
    labelPrefix: string,
    strokeColor: string,
    fillColor: string
  ) => {
    const gap = 10;
    const innerW = cardW - 28;
    const boxW = (innerW - (numBoxes - 1) * gap) / numBoxes;
    const boxY = 114;
    const boxH = 104;

    return Array.from({ length: numBoxes }, (_, gi) => {
      const bx = cardX + 14 + gi * (boxW + gap);
      const cols = itemsPerBox <= 3 ? itemsPerBox : itemsPerBox <= 4 ? 2 : 3;
      const rows = Math.ceil(itemsPerBox / cols);
      const cellX = Math.min(22, (boxW - 10) / cols);
      const cellY = Math.min(26, (boxH - 22) / rows);

      return (
        <g key={gi}>
          <rect
            x={bx}
            y={boxY}
            width={boxW}
            height={boxH}
            rx={10}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.8}
            strokeDasharray={isDashed ? '5 3' : undefined}
          />
          {Array.from({ length: itemsPerBox }, (_, j) => {
            const col = j % cols;
            const row = Math.floor(j / cols);
            const ix = bx + boxW / 2 + (col - (cols - 1) / 2) * cellX;
            const iy = boxY + boxH / 2 - 4 + (row - (rows - 1) / 2) * cellY;
            return (
              <text key={j} x={ix} y={iy} textAnchor="middle" dominantBaseline="central" fontSize={14}>
                {d.icon}
              </text>
            );
          })}
          <text
            x={bx + boxW / 2}
            y={boxY + boxH + 16}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill={strokeColor}
          >
            {`${labelPrefix}${gi + 1}`}
          </text>
        </g>
      );
    });
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e40af' }}>除法的基本应用 · 等分除 vs 包含除同屏对比</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Left card: 等分（求每份数） */}
          <rect x={18} y={14} width={330} height={338} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={2} />
          <rect x={30} y={24} width={112} height={24} rx={7} fill="#2563eb" />
          <text x={86} y={40} textAnchor="middle" fontSize={12} fontWeight={800} fill="#ffffff">
            题① 等分（求每份）
          </text>
          <text x={183} y={72} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e3a8a">
            {d.leftQ}
          </text>
          <text x={183} y={94} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#3b82f6">
            {`已知：总数 ${d.total}，平均分成 ${d.groups} 份 → 求每份几个`}
          </text>

          {renderGroupBoxes(18, 330, d.groups, d.perGroup, false, `第`, '#2563eb', '#ffffff')}

          {showAns ? (
            <g>
              <rect x={34} y={252} width={298} height={42} rx={9} fill="#ffffff" stroke="#3b82f6" strokeWidth={1.6} />
              <text x={183} y={279} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1d4ed8">
                {`${d.total} ÷ ${d.groups} = ${d.perGroup}（${d.leftUnit}）`}
              </text>
              <rect x={54} y={304} width={258} height={32} rx={8} fill="#dbeafe" />
              <text x={183} y={324} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e40af">
                {`乘法检验：${d.groups} × ${d.perGroup} = ${d.total} ✓（口诀：${d.mnemonic}）`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={64} y={266} width={238} height={48} rx={10} fill="#ffffff" stroke="#93c5fd" strokeWidth={1.5} strokeDasharray="5 3" />
              <text x={183} y={295} textAnchor="middle" fontSize={14} fontWeight={700} fill="#64748b">
                先在草稿本列出算式和单位吧！
              </text>
            </g>
          )}

          {/* Right card: 包含（求份数） */}
          <rect x={372} y={14} width={330} height={338} rx={12} fill="#f0fdf4" stroke="#86efac" strokeWidth={2} />
          <rect x={384} y={24} width={112} height={24} rx={7} fill="#16a34a" />
          <text x={440} y={40} textAnchor="middle" fontSize={12} fontWeight={800} fill="#ffffff">
            题② 包含（求份数）
          </text>
          <text x={537} y={72} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#14532d">
            {d.rightQ}
          </text>
          <text x={537} y={94} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#16a34a">
            {`已知：总数 ${d.total}，每份 ${d.perGroup} 个 → 求能分几份`}
          </text>

          {renderGroupBoxes(372, 330, d.groups, d.perGroup, true, `份`, '#16a34a', '#ffffff')}

          {showAns ? (
            <g>
              <rect x={388} y={252} width={298} height={42} rx={9} fill="#ffffff" stroke="#22c55e" strokeWidth={1.6} />
              <text x={537} y={279} textAnchor="middle" fontSize={19} fontWeight={900} fill="#15803d">
                {`${d.total} ÷ ${d.perGroup} = ${d.groups}（${d.rightUnit}）`}
              </text>
              <rect x={408} y={304} width={258} height={32} rx={8} fill="#dcfce7" />
              <text x={537} y={324} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#166534">
                {`乘法检验：${d.perGroup} × ${d.groups} = ${d.total} ✓（口诀：${d.mnemonic}）`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={418} y={266} width={238} height={48} rx={10} fill="#ffffff" stroke="#86efac" strokeWidth={1.5} strokeDasharray="5 3" />
              <text x={537} y={295} textAnchor="middle" fontSize={14} fontWeight={700} fill="#64748b">
                先在草稿本列出算式和单位吧！
              </text>
            </g>
          )}

          {/* Bottom summary banner */}
          <rect x={18} y={364} width={684} height={44} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.6} />
          <text x={360} y={382} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#92400e">
            相同点：都是平均分，都用除法，共用同一句乘法口诀（{d.mnemonic}）！
          </text>
          <text x={360} y={400} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">
            不同点：除数和商的意思互换——千万别把算出的答案当已知条件，更要看清问题写对单位！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PAIRS.map((item, i) => (
            <button
              key={item.title}
              className={`${styles.controlBtn} ${i === idx ? styles.controlBtnActive : ''}`}
              onClick={() => setIdx(i)}
            >
              {`${item.icon} ${item.title}`}
            </button>
          ))}
          <button
            className={`${styles.controlBtn} ${showAns ? styles.controlBtnActive : ''}`}
            onClick={() => setShowAns((v) => !v)}
          >
            {showAns ? '隐藏算式自测' : '显示算式与检验'}
          </button>
        </div>
      </div>
    </div>
  );
}
