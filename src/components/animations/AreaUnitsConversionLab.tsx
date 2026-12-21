'use client';

import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const CONVERSIONS = [
  { eq: '1 dm² = 100 cm²', desc: '1 平方分米 = 100 平方厘米（10×10）' },
  { eq: '1 m² = 100 dm²', desc: '1 平方米 = 100 平方分米（10×10）' },
  { eq: '1 m² = 10000 cm²', desc: '跨两级：100 × 100 = 10000 平方厘米' },
];

export default function AreaUnitsConversionLab() {
  const [filled, setFilled] = useState(10);
  const [cardIdx, setCardIdx] = useState(0);
  const ox = 56;
  const oy = 66;
  const sz = 26;
  const isFull = filled === 100;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#7c3aed" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#5b21b6' }}>面积单位间的进率 · 为什么是 100 而不是 10？</span>
        <button className={styles.controlBtn} onClick={() => setFilled(0)}>
          <RotateCcw size={14} /> 清空方格
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          <defs>
            <marker id="areaArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#ea580c" />
            </marker>
          </defs>

          {/* Left title & top edge label (zero overlap) */}
          <text x={ox + 130} y={24} textAnchor="middle" fontSize={14} fill="#1e293b" fontWeight={800}>
            大正方形：1 平方分米 (1 dm²)
          </text>
          <text x={ox + 130} y={44} textAnchor="middle" fontSize={12} fill="#ea580c" fontWeight={800}>
            边长：1 分米 = 10 厘米（每行铺 10 格）
          </text>
          <line x1={ox} y1={54} x2={ox + 260} y2={54} stroke="#ea580c" strokeWidth={2} markerEnd="url(#areaArr)" />

          {/* Left vertical edge label */}
          <line x1={42} y1={oy} x2={42} y2={oy + 260} stroke="#ea580c" strokeWidth={2} markerEnd="url(#areaArr)" />
          <text
            x={26}
            y={oy + 130}
            textAnchor="middle"
            fontSize={12}
            fill="#ea580c"
            fontWeight={800}
            transform={`rotate(-90, 26, ${oy + 130})`}
          >
            1 分米 = 10 厘米（共 10 行）
          </text>

          {/* Outer square & 10x10 grid */}
          <rect x={ox} y={oy} width={260} height={260} fill="#ffffff" stroke="#64748b" strokeWidth={2} />
          {Array.from({ length: filled }, (_, i) => {
            const r = Math.floor(i / 10);
            const c = i % 10;
            return (
              <rect
                key={i}
                x={ox + c * sz + 0.6}
                y={oy + r * sz + 0.6}
                width={sz - 1.2}
                height={sz - 1.2}
                fill="#6ee7b7"
                stroke="#10b981"
                strokeWidth={0.7}
                rx={1.5}
              />
            );
          })}
          {Array.from({ length: 11 }, (_, i) => (
            <g key={`g-${i}`}>
              <line x1={ox + i * sz} y1={oy} x2={ox + i * sz} y2={oy + 260} stroke="#cbd5e1" strokeWidth={0.8} />
              <line x1={ox} y1={oy + i * sz} x2={ox + 260} y2={oy + i * sz} stroke="#cbd5e1" strokeWidth={0.8} />
            </g>
          ))}

          {/* Full overlay badge */}
          {isFull && (
            <g>
              <rect x={ox + 35} y={oy + 98} width={190} height={64} rx={12} fill="#059669" fillOpacity={0.94} />
              <text x={ox + 130} y={oy + 125} textAnchor="middle" fontSize={15} fill="#ffffff" fontWeight={900}>
                🎉 正好铺满！
              </text>
              <text x={ox + 130} y={oy + 148} textAnchor="middle" fontSize={14} fill="#d1fae5" fontWeight={800}>
                10 × 10 = 100 个 1cm²
              </text>
            </g>
          )}

          {/* Legend under square */}
          <rect x={ox} y={340} width={260} height={58} rx={10} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.4} />
          <text x={ox + 130} y={363} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">
            每 1 个绿色小方格 = 1 平方厘米 (1cm²)
          </text>
          <text x={ox + 130} y={385} textAnchor="middle" fontSize={12} fontWeight={700} fill="#3b82f6">
            大单位化小单位 ×100（添2个0），小化大 ÷100
          </text>

          {/* Right Top: Live stats card */}
          <rect x={346} y={24} width={352} height={106} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
          <text x={366} y={50} fontSize={13} fill="#64748b" fontWeight={700}>
            📊 铺方格实时统计
          </text>
          <text x={366} y={82} fontSize={18} fill="#1e293b" fontWeight={900}>
            {`已铺 ${filled} 格 = ${filled} 平方厘米 (cm²)`}
          </text>
          <text x={366} y={110} fontSize={13.5} fill={isFull ? '#059669' : '#6366f1'} fontWeight={800}>
            {isFull
              ? '✅ 1 平方分米 = 10 × 10 = 100 平方厘米！'
              : `已铺 ${Math.floor(filled / 10)} 整行 + ${filled % 10} 格，还差 ${100 - filled} 格铺满！`}
          </text>

          {/* Right Middle: Why 100 instead of 10 */}
          <rect x={346} y={146} width={352} height={124} rx={12} fill="#fffbeb" stroke="#facc15" strokeWidth={1.6} />
          <text x={366} y={172} fontSize={13.5} fill="#92400e" fontWeight={800}>
            🤔 为什么长度进率是 10，面积进率却是 100？
          </text>
          <text x={366} y={198} fontSize={12.5} fill="#78350f" fontWeight={700}>
            ① 长度是一维（只看 1 条边）：1 dm = 10 cm（×10）
          </text>
          <rect x={366} y={208} width={110} height={7} rx={3} fill="#f97316" />
          <text x={486} y={215} fontSize={11} fontWeight={700} fill="#ea580c">
            1 个方向 ×10
          </text>
          <text x={366} y={238} fontSize={12.5} fill="#78350f" fontWeight={700}>
            ② 面积是二维（长和宽各乘 10）：10 × 10 = 100！
          </text>
          <rect x={366} y={247} width={44} height={14} rx={2} fill="#10b981" />
          <text x={420} y={258} fontSize={11} fontWeight={700} fill="#059669">
            长 ×10 且 宽 ×10 → 面积 ×100
          </text>

          {/* Right Bottom: Conversion flashcard */}
          <rect x={346} y={286} width={352} height={112} rx={12} fill="#f5f3ff" stroke="#a78bfa" strokeWidth={1.6} />
          <text x={366} y={312} fontSize={13} fill="#5b21b6" fontWeight={800}>
            ⚡ 常用面积单位换算卡（点击下方切换）
          </text>
          <rect x={366} y={324} width={312} height={38} rx={8} fill="#ffffff" stroke="#c4b5fd" strokeWidth={1.2} />
          <text x={522} y={349} textAnchor="middle" fontSize={18} fill="#6d28d9" fontWeight={900}>
            {CONVERSIONS[cardIdx].eq}
          </text>
          <text x={522} y={384} textAnchor="middle" fontSize={12} fill="#5b21b6" fontWeight={700}>
            {CONVERSIONS[cardIdx].desc}
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          <button className={styles.controlBtn} onClick={() => setFilled((v) => Math.min(v + 1, 100))} disabled={isFull}>
            铺 1 个 (+1cm²)
          </button>
          <button className={styles.controlBtn} onClick={() => setFilled(10)}>
            铺 1 行 (10cm²)
          </button>
          <button className={styles.controlBtn} onClick={() => setFilled((v) => Math.min(v + 10, 100))} disabled={isFull}>
            再铺 1 行 (+10cm²)
          </button>
          <button
            className={`${styles.controlBtn} ${isFull ? styles.controlBtnActive : ''}`}
            onClick={() => setFilled(100)}
          >
            ✨ 一键铺满 (100cm²)
          </button>
          <button className={styles.controlBtn} onClick={() => setCardIdx((i) => (i + 1) % CONVERSIONS.length)}>
            切换换算卡 →
          </button>
        </div>
      </div>
    </div>
  );
}
