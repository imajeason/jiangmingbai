'use client';

import React, { useState } from 'react';
import { Sparkles, Scissors } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Pattern = 'heart' | 'tree' | 'flower' | 'butterfly';

const patternNames: Record<Pattern, string> = {
  heart: '爱心',
  tree: '圣诞松树',
  flower: '五角窗花',
  butterfly: '小蝴蝶',
};

// Half-pattern paths (right half of the shape, fold edge is at x=0)
const halfPaths: Record<Pattern, string> = {
  heart: 'M0,-35 C0,-50 20,-60 40,-50 C60,-40 65,-15 50,5 C40,20 20,35 0,45 Z',
  tree: 'M0,-55 L15,-30 L8,-30 L25,-5 L15,-5 L35,20 L20,20 L40,45 L5,45 L5,60 L0,60 Z',
  flower: 'M0,-52 L12,-18 L46,-18 L18,4 L28,38 L0,18 Z',
  butterfly: 'M0,-10 C10,-40 45,-50 50,-30 C55,-10 40,5 30,10 C45,15 55,35 45,45 C35,55 10,40 0,20 Z',
};

export default function PaperCuttingLab() {
  const [pattern, setPattern] = useState<Pattern>('heart');
  const [folds, setFolds] = useState(1);
  const [cut, setCut] = useState(false);

  const symmetryLines = folds === 1 ? 1 : 2;

  const handleCut = () => {
    setCut((prev) => !prev);
  };

  const reset = (p?: Pattern, f?: number) => {
    if (p) setPattern(p);
    if (f !== undefined) setFolds(f);
    setCut(false);
  };

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 680, margin: '0 auto' }}>
      {/* Toolbar */}
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>趣味对称剪纸工坊</span>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {(Object.keys(patternNames) as Pattern[]).map((p) => (
          <button
            key={p}
            onClick={() => reset(p)}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: pattern === p ? '2px solid #dc2626' : '2px solid #e5e7eb',
              background: pattern === p ? '#fef2f2' : '#fff',
              color: pattern === p ? '#dc2626' : '#374151',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            {patternNames[p]}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
        <span style={{ fontSize: 14, color: '#374151', fontWeight: 600 }}>折叠次数：</span>
        {[1, 2].map((f) => (
          <button
            key={f}
            onClick={() => reset(undefined, f)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: folds === f ? '2px solid #2563eb' : '2px solid #e5e7eb',
              background: folds === f ? '#eff6ff' : '#fff',
              color: folds === f ? '#2563eb' : '#374151',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            {f === 1 ? '对折1次' : '对折2次'}
          </button>
        ))}
      </div>

      {/* SVG Canvas */}
      <svg
        viewBox="-80 -80 160 160"
        width="100%"
        style={{ maxHeight: 340, background: '#fffbeb', borderRadius: 12, border: '2px solid #fbbf24' }}
      >
        {!cut ? (
          /* Folded state: show half paper with cut outline */
          <>
            {/* Paper background - folded */}
            <rect x={0} y={-65} width={70} height={130} fill="#fca5a5" rx={2} opacity={0.8} />
            {/* Fold edge label */}
            <line x1={0} y1={-65} x2={0} y2={65} stroke="#991b1b" strokeWidth={3} />
            <text x={-4} y={-70} textAnchor="end" fontSize={9} fill="#991b1b" fontWeight={700}>折痕边</text>
            {/* Open edge label */}
            <line x1={70} y1={-65} x2={70} y2={65} stroke="#f97316" strokeWidth={1.5} strokeDasharray="4,3" />
            <text x={74} y={-70} textAnchor="start" fontSize={9} fill="#ea580c" fontWeight={700}>开口边</text>
            {/* Cut outline (dashed) */}
            <path d={halfPaths[pattern]} fill="none" stroke="#dc2626" strokeWidth={1.5} strokeDasharray="4,3" />
            {/* Scissors icon hint */}
            <text x={35} y={75} textAnchor="middle" fontSize={8} fill="#6b7280">✂️ 沿虚线剪裁</text>
          </>
        ) : (
          /* Unfolded state: show full symmetric pattern */
          <>
            {/* Symmetry axis lines */}
            {symmetryLines >= 1 && (
              <line x1={0} y1={-75} x2={0} y2={75} stroke="#2563eb" strokeWidth={1.5} strokeDasharray="5,4" />
            )}
            {symmetryLines >= 2 && (
              <line x1={-75} y1={0} x2={75} y2={0} stroke="#2563eb" strokeWidth={1.5} strokeDasharray="5,4" />
            )}
            {/* Axis label */}
            <text x={4} y={-72} fontSize={8} fill="#2563eb" fontWeight={600}>对称轴</text>

            {/* Full pattern - mirror based on folds */}
            {folds === 1 ? (
              <>
                <path d={halfPaths[pattern]} fill="#ef4444" opacity={0.85} />
                <g transform="scale(-1,1)">
                  <path d={halfPaths[pattern]} fill="#ef4444" opacity={0.85} />
                </g>
              </>
            ) : (
              <>
                {/* 2 folds = 4 copies */}
                <path d={halfPaths[pattern]} fill="#ef4444" opacity={0.85} />
                <g transform="scale(-1,1)">
                  <path d={halfPaths[pattern]} fill="#ef4444" opacity={0.85} />
                </g>
                <g transform="scale(1,-1)">
                  <path d={halfPaths[pattern]} fill="#ef4444" opacity={0.85} />
                </g>
                <g transform="scale(-1,-1)">
                  <path d={halfPaths[pattern]} fill="#ef4444" opacity={0.85} />
                </g>
              </>
            )}
          </>
        )}
      </svg>

      {/* Cut button */}
      <div style={{ textAlign: 'center', marginTop: 12 }}>
        <button
          onClick={handleCut}
          style={{
            padding: '10px 28px',
            borderRadius: 10,
            border: 'none',
            background: cut ? '#2563eb' : '#dc2626',
            color: '#fff',
            fontWeight: 700,
            fontSize: 15,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Scissors size={16} />
          {cut ? '重新对折' : '剪开并展开'}
        </button>
      </div>

      {/* Conclusion card */}
      <div
        style={{
          marginTop: 14,
          padding: '12px 16px',
          background: '#eff6ff',
          borderRadius: 10,
          border: '1px solid #bfdbfe',
          fontSize: 13,
          color: '#1e40af',
          lineHeight: 1.7,
        }}
      >
        <strong>📐 对称小知识：</strong>
        对折 {folds} 次后剪纸，展开后会得到 {Math.pow(2, folds)} 份相同的图案。
        折痕就是<strong>对称轴</strong>，剪纸图案沿对称轴<strong>完全重合</strong>，这就是轴对称！
      </div>
    </div>
  );
}