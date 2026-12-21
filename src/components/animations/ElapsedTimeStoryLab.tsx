'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Story {
  title: string;
  icon: string;
  sh: number;
  sm: number;
  eh: number;
  em: number;
  p1: number;
  p2: number;
  total: number;
  formula: string;
}

const STORIES: Story[] = [
  {
    title: '吃早饭',
    icon: '🥣',
    sh: 7,
    sm: 15,
    eh: 7,
    em: 45,
    p1: 30,
    p2: 0,
    total: 30,
    formula: '同小时直接减：45 − 15 = 30（分）',
  },
  {
    title: '数学课',
    icon: '📐',
    sh: 8,
    sm: 20,
    eh: 9,
    em: 0,
    p1: 40,
    p2: 0,
    total: 40,
    formula: '9:00 看作 8时60分：60 − 20 = 40（分）',
  },
  {
    title: '课间阅读',
    icon: '📖',
    sh: 9,
    sm: 40,
    eh: 10,
    em: 15,
    p1: 20,
    p2: 15,
    total: 35,
    formula: '整点搭桥：(60 − 40) + 15 = 20 + 15 = 35（分）',
  },
  {
    title: '下午踢球',
    icon: '⚽',
    sh: 15,
    sm: 45,
    eh: 16,
    em: 30,
    p1: 15,
    p2: 30,
    total: 45,
    formula: '整点搭桥：(60 − 45) + 30 = 15 + 30 = 45（分）',
  },
];

const fmt = (h: number, m: number) => `${h}:${String(m).padStart(2, '0')}`;

export default function ElapsedTimeStoryLab() {
  const [idx, setIdx] = useState(2); // 默认展示经典跨整点搭桥题
  const [showBridge, setShowBridge] = useState(true);
  const s = STORIES[idx];
  const hasBridge = s.p2 > 0;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e40af' }}>我与时间的故事 · 经过时间与整点搭桥法</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', borderRadius: 12 }}>
          <defs>
            <marker id="elapArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 Z" fill="#64748b" />
            </marker>
          </defs>
          <rect width={720} height={420} rx={12} fill="#f8fafc" />

          {/* Header title */}
          <text x={360} y={32} textAnchor="middle" fontSize={18} fontWeight={800} fill="#1e293b">
            {`${s.icon} 日常故事：${s.title}`}
          </text>

          {/* Start card */}
          <rect x={110} y={46} width={160} height={54} rx={10} fill="#dbeafe" stroke="#3b82f6" strokeWidth={2} />
          <text x={190} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e40af">
            开始时刻
          </text>
          <text x={190} y={90} textAnchor="middle" fontSize={21} fontWeight={900} fill="#1d4ed8">
            {fmt(s.sh, s.sm)}
          </text>

          {/* Middle arrow */}
          <line x1={282} y1={73} x2={434} y2={73} stroke="#64748b" strokeWidth={2} markerEnd="url(#elapArrow)" />
          <rect x={312} y={56} width={96} height={24} rx={12} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.2} />
          <text x={360} y={72} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b45309">
            {`经过 ${s.total} 分钟`}
          </text>

          {/* End card */}
          <rect x={450} y={46} width={160} height={54} rx={10} fill="#dcfce7" stroke="#22c55e" strokeWidth={2} />
          <text x={530} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill="#166534">
            结束时刻
          </text>
          <text x={530} y={90} textAnchor="middle" fontSize={21} fontWeight={900} fill="#15803d">
            {fmt(s.eh, s.em)}
          </text>

          {/* Time axis */}
          <line x1={70} y1={212} x2={650} y2={212} stroke="#cbd5e1" strokeWidth={3} strokeLinecap="round" />
          <circle cx={120} cy={212} r={8} fill="#2563eb" />
          <text x={120} y={238} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">
            {fmt(s.sh, s.sm)}
          </text>

          <circle cx={600} cy={212} r={8} fill="#16a34a" />
          <text x={600} y={238} textAnchor="middle" fontSize={14} fontWeight={800} fill="#15803d">
            {fmt(s.eh, s.em)}
          </text>

          {/* Single arc (same hour or ends at :00) */}
          {(!hasBridge || !showBridge) && (
            <g>
              <path d="M120,204 Q360,118 600,204" fill="none" stroke="#2563eb" strokeWidth={3.2} />
              <rect x={304} y={136} width={112} height={28} rx={14} fill="#dbeafe" stroke="#3b82f6" strokeWidth={1.4} />
              <text x={360} y={155} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">
                {`共 ${s.total} 分钟`}
              </text>
            </g>
          )}

          {/* Cross-hour bridge */}
          {hasBridge && showBridge && (
            <g>
              <rect x={352} y={168} width={16} height={44} rx={4} fill="#f97316" />
              <circle cx={360} cy={212} r={7} fill="#ea580c" />
              <text x={360} y={238} textAnchor="middle" fontSize={14} fontWeight={800} fill="#ea580c">
                {`${fmt(s.sh + 1, 0)}（整点桥）`}
              </text>

              <path d="M120,204 Q240,132 360,168" fill="none" stroke="#2563eb" strokeWidth={3} />
              <rect x={182} y={134} width={104} height={24} rx={12} fill="#dbeafe" stroke="#3b82f6" strokeWidth={1.2} />
              <text x={234} y={150} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">
                {`第①段：${s.p1} 分`}
              </text>

              <path d="M360,168 Q480,132 600,204" fill="none" stroke="#f97316" strokeWidth={3} />
              <rect x={434} y={134} width={104} height={24} rx={12} fill="#ffedd5" stroke="#f97316" strokeWidth={1.2} />
              <text x={486} y={150} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#c2410c">
                {`第②段：${s.p2} 分`}
              </text>
            </g>
          )}

          {/* Formula card */}
          <rect x={60} y={264} width={600} height={60} rx={12} fill="#fefce8" stroke="#eab308" strokeWidth={1.8} />
          <text x={360} y={289} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#854d0e">
            {s.formula}
          </text>
          <text x={360} y={313} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#a16207">
            {`答：${s.title}一共经过了 ${s.total} 分钟`}
          </text>

          {/* Pitfall tip */}
          <rect x={60} y={338} width={600} height={58} rx={10} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.5} />
          <text x={360} y={362} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#dc2626">
            ⚠️ 避坑铁律：1 小时 = 60 分，跨整点千万别按十进制“借 1 当 100”！
          </text>
          <text x={360} y={383} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#b91c1c">
            搭桥法：先算离整点差几分（60 − 开始分），再加整点后的分钟数！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {STORIES.map((st, i) => (
            <button
              key={st.title}
              className={`${styles.controlBtn} ${i === idx ? styles.controlBtnActive : ''}`}
              onClick={() => setIdx(i)}
            >
              {`${st.icon} ${st.title}（${fmt(st.sh, st.sm)}→${fmt(st.eh, st.em)}）`}
            </button>
          ))}
          {hasBridge && (
            <button
              className={`${styles.controlBtn} ${showBridge ? styles.controlBtnActive : ''}`}
              onClick={() => setShowBridge((v) => !v)}
            >
              {showBridge ? '隐藏整点搭桥拆解' : '显示整点搭桥拆解'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
