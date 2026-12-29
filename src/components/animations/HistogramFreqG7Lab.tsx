'use client';

import React, { useState } from 'react';

type ViewMode = 'histogram' | 'compare';

const BINS = [
  { label: '50~60', low: 50, high: 60, count: 3 },
  { label: '60~70', low: 60, high: 70, count: 7 },
  { label: '70~80', low: 70, high: 80, count: 14 },
  { label: '80~90', low: 80, high: 90, count: 18 },
  { label: '90~100', low: 90, high: 100, count: 8 },
];

export default function HistogramFreqG7Lab() {
  const [mode, setMode] = useState<ViewMode>('histogram');
  const [selectedBin, setSelectedBin] = useState<number>(3);

  const total = BINS.reduce((s, b) => s + b.count, 0); // 50
  const cur = BINS[selectedBin];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          频数分布直方图：紧挨无空隙的连续区间，一眼看清数据“峰谷”形态
        </text>

        {mode === 'histogram' ? (
          <>
            {/* Axes */}
            <line x1={74} y1={226} x2={410} y2={226} stroke="#334155" strokeWidth={2} />
            <line x1={74} y1={226} x2={74} y2={54} stroke="#334155" strokeWidth={2} />
            <text x={66} y={48} textAnchor="end" fontSize={11.5} fontWeight={700} fill="#475569">频数(人)</text>
            <text x={418} y={230} fontSize={11.5} fontWeight={700} fill="#475569">成绩(分)</text>

            {/* Contiguous bars (no gap!) */}
            {BINS.map((b, i) => {
              const bw = 60;
              const bx = 86 + i * bw;
              const bh = (b.count / 20) * 150;
              const active = i === selectedBin;
              return (
                <g key={b.label} style={{ cursor: 'pointer' }} onClick={() => setSelectedBin(i)}>
                  <rect
                    x={bx}
                    y={226 - bh}
                    width={bw}
                    height={bh}
                    fill={active ? '#0284c7' : '#93c5fd'}
                    stroke="#1e3a8a"
                    strokeWidth={1.6}
                  />
                  <text x={bx + bw / 2} y={218 - bh} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={active ? '#0369a1' : '#334155'}>
                    {b.count}
                  </text>
                  <text x={bx} y={244} textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569">{b.low}</text>
                  {i === BINS.length - 1 && (
                    <text x={bx + bw} y={244} textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569">{b.high}</text>
                  )}
                </g>
              );
            })}

            {/* Right info card */}
            <rect x={442} y={56} width={190} height={192} rx={12} fill="#ffffff" stroke="#cbd5e1" />
            <text x={537} y={82} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e293b">选中组详情</text>
            <text x={537} y={114} textAnchor="middle" fontSize={16} fontWeight={900} fill="#0284c7">
              {cur.low} ≤ x &lt; {cur.high} 分
            </text>
            <text x={537} y={144} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#334155">
              频数：{cur.count} 人（共 {total} 人）
            </text>
            <text x={537} y={170} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#047857">
              占比：{((cur.count / total) * 100).toFixed(0)}%
            </text>
            <text x={537} y={204} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#be123c">
              80 分以上优秀率：
            </text>
            <text x={537} y={224} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">
              (18 + 8) ÷ 50 = 52%
            </text>
          </>
        ) : (
          <>
            <rect x={44} y={50} width={274} height={212} rx={12} fill="#eff6ff" stroke="#93c5fd" />
            <text x={181} y={78} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1d4ed8">频数分布直方图</text>
            <text x={64} y={112} fontSize={13} fontWeight={700} fill="#1e3a8a">• 小长方形紧挨在一起，没有空隙</text>
            <text x={64} y={142} fontSize={13} fontWeight={700} fill="#1e3a8a">• 横轴是连续的数值分组区间</text>
            <text x={64} y={172} fontSize={13} fontWeight={700} fill="#1e3a8a">• 展示成绩、身高等连续数据分布</text>
            <text x={64} y={202} fontSize={13} fontWeight={700} fill="#1e3a8a">• 等距分组时，高直接表示频数</text>
            <text x={181} y={240} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#0284c7">看整体“集中在哪一段”</text>

            <rect x={342} y={50} width={274} height={212} rx={12} fill="#fef3c7" stroke="#f59e0b" />
            <text x={479} y={78} textAnchor="middle" fontSize={15} fontWeight={900} fill="#b45309">普通条形统计图</text>
            <text x={362} y={112} fontSize={13} fontWeight={700} fill="#92400e">• 长条之间有明显空隙（彼此独立）</text>
            <text x={362} y={142} fontSize={13} fontWeight={700} fill="#92400e">• 横轴是离散类别（篮球/足球等）</text>
            <text x={362} y={172} fontSize={13} fontWeight={700} fill="#92400e">• 各类别顺序调换不影响图意</text>
            <text x={362} y={202} fontSize={13} fontWeight={700} fill="#92400e">• 柱高直接代表该类具体数量</text>
            <text x={479} y={240} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#d97706">比不同类别的“数量高低”</text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('histogram')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'histogram' ? '#0284c7' : '#cbd5e1',
            background: mode === 'histogram' ? '#0284c7' : '#ffffff',
            color: mode === 'histogram' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          直方图交互读图
        </button>
        <button
          type="button"
          onClick={() => setMode('compare')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'compare' ? '#0284c7' : '#cbd5e1',
            background: mode === 'compare' ? '#0284c7' : '#ffffff',
            color: mode === 'compare' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          对比：直方图 vs 条形图
        </button>

        {mode === 'histogram' && (
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {BINS.map((b, i) => (
              <button
                key={b.label}
                type="button"
                onClick={() => setSelectedBin(i)}
                style={{
                  padding: '4px 9px',
                  borderRadius: 8,
                  border: '1px solid',
                  borderColor: selectedBin === i ? '#16a34a' : '#cbd5e1',
                  background: selectedBin === i ? '#16a34a' : '#ffffff',
                  color: selectedBin === i ? '#ffffff' : '#334155',
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                {b.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
