'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ScaleItem {
  name: string;
  icon: string;
  g: number;
  note: string;
}

const ITEMS: ScaleItem[] = [
  { name: '1枚硬币', icon: '🪙', g: 1, note: '约 1 克（非常轻，用克 g）' },
  { name: '1个鸡蛋', icon: '🥚', g: 50, note: '约 50 克（20 个鸡蛋 ≈ 1 千克）' },
  { name: '1袋食盐', icon: '🧂', g: 500, note: '500 克（2 袋食盐 = 1 千克）' },
  { name: '1千克铁块', icon: '🧱', g: 1000, note: '1000 克 = 1 千克（体积小、密度大）' },
  { name: '1千克棉花', icon: '☁️', g: 1000, note: '1000 克 = 1 千克（体积蓬松，和铁块一样重！）' },
];

const WEIGHTS = [
  { label: '+1g', v: 1 },
  { label: '+50g', v: 50 },
  { label: '+500g', v: 500 },
  { label: '+1kg (1000g)', v: 1000 },
];

export default function MassUnitsLab() {
  const [itemIdx, setItemIdx] = useState(4); // 默认 1千克棉花，直观破除铁vs棉花误区
  const [right, setRight] = useState(1000);
  const item = ITEMS[itemIdx];
  const left = item.g;
  const diff = left - right;
  // SVG rotate 正值为顺时针（右沉左翘），所以左重(diff>0)时应逆时针旋转(负角)！
  const angle = diff === 0 ? 0 : diff > 0 ? -Math.min(11, Math.max(4, diff / 40)) : Math.min(11, Math.max(4, -diff / 40));
  const balanced = diff === 0;
  const isKgCompare = item.g === 1000;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#16a34a" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#166534' }}>认识质量单位 · 动态天平称重实验室</span>
        <button className={styles.controlBtn} onClick={() => setRight(0)}>
          <RotateCcw size={14} /> 清空右侧砝码
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Status badge at top */}
          <rect
            x={210}
            y={14}
            width={300}
            height={36}
            rx={18}
            fill={balanced ? '#dcfce7' : '#fef3c7'}
            stroke={balanced ? '#16a34a' : '#f59e0b'}
            strokeWidth={1.8}
          />
          <text
            x={360}
            y={37}
            textAnchor="middle"
            fontSize={14.5}
            fontWeight={800}
            fill={balanced ? '#166534' : '#b45309'}
          >
            {balanced
              ? '✅ 天平水平平衡！左右一样重'
              : diff > 0
              ? `⬅️ 左边重了 ${diff}g，右侧需要加砝码！`
              : `➡️ 右边重了 ${-diff}g，右侧砝码超重啦！`}
          </text>

          {/* Scale stand */}
          <polygon points="360,118 332,272 388,272" fill="#475569" />
          <rect x={286} y={272} width={148} height={16} rx={8} fill="#334155" />

          {/* Tilting beam */}
          <g transform={`rotate(${angle}, 360, 118)`} style={{ transition: 'transform 0.35s ease' }}>
            <rect x={150} y={111} width={420} height={14} rx={7} fill="#64748b" />
            <circle cx={360} cy={118} r={10} fill="#fbbf24" stroke="#92400e" strokeWidth={2.5} />

            {/* Left pan */}
            <line x1={178} y1={125} x2={178} y2={208} stroke="#94a3b8" strokeWidth={2} />
            <rect x={108} y={208} width={140} height={10} rx={5} fill="#64748b" />
            <rect x={116} y={150} width={124} height={58} rx={10} fill="#dbeafe" stroke="#2563eb" strokeWidth={2} />
            <text x={178} y={175} textAnchor="middle" fontSize={22}>
              {item.icon}
            </text>
            <text x={178} y={199} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e3a8a">
              {`${item.name} (${left}g)`}
            </text>

            {/* Right pan */}
            <line x1={542} y1={125} x2={542} y2={208} stroke="#94a3b8" strokeWidth={2} />
            <rect x={472} y={208} width={140} height={10} rx={5} fill="#64748b" />
            <rect x={480} y={150} width={124} height={58} rx={10} fill={right > 0 ? '#fef3c7' : '#f1f5f9'} stroke="#f59e0b" strokeWidth={2} />
            <text x={542} y={176} textAnchor="middle" fontSize={15} fontWeight={900} fill="#92400e">
              {right > 0 ? `砝码 ${right}g` : '空托盘'}
            </text>
            <text x={542} y={198} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">
              {right >= 1000 ? `= ${(right / 1000).toFixed(right % 1000 === 0 ? 0 : 2)} kg` : '点击下方加砝码'}
            </text>
          </g>

          {/* Insight / Cotton vs Iron myth buster */}
          <rect x={36} y={306} width={648} height={46} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.5} />
          <text x={360} y={334} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#854d0e">
            {isKgCompare
              ? `💡 破除误区：1 千克棉花和 1 千克铁都是 1000g，一样重！只是棉花体积蓬松更大！`
              : `📌 当前物品：${item.name} — ${item.note}`}
          </text>

          {/* Bottom formula bar */}
          <rect x={36} y={364} width={648} height={40} rx={10} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={1.5} />
          <text x={360} y={389} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#0369a1">
            {`核心进率：1 千克 (kg) = 1000 克 (g) ｜ 当前左盘 ${left}g，右盘 ${right}g`}
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {ITEMS.map((it, i) => (
            <button
              key={it.name}
              className={`${styles.controlBtn} ${i === itemIdx ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setItemIdx(i);
                setRight(0);
              }}
            >
              {`${it.icon} ${it.name} (${it.g}g)`}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {WEIGHTS.map((w) => (
            <button key={w.label} className={styles.controlBtn} onClick={() => setRight((r) => Math.min(r + w.v, 5000))}>
              {w.label}
            </button>
          ))}
          <button className={styles.controlBtn} onClick={() => setRight(left)}>
            ✨ 一键配平
          </button>
          <button className={styles.controlBtn} onClick={() => setRight(0)}>
            清空砝码
          </button>
        </div>
      </div>
    </div>
  );
}
