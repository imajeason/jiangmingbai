'use client';

import React, { useState } from 'react';

const GROUPS = [
  { range: '100~120', low: 100, high: 120, freq: 4 },
  { range: '120~140', low: 120, high: 140, freq: 8 },
  { range: '140~160', low: 140, high: 160, freq: 15 },
  { range: '160~180', low: 160, high: 180, freq: 13 },
  { range: '180~200', low: 180, high: 200, freq: 10 },
];

export default function HistogramReadingG7Lab() {
  // Highlight all groups with low >= threshold (e.g. jump rope >= 160 counts/min)
  const [threshold, setThreshold] = useState<number>(160);

  const total = GROUPS.reduce((s, g) => s + g.freq, 0); // 50
  const hitCount = GROUPS.filter((g) => g.low >= threshold).reduce((s, g) => s + g.freq, 0);
  const hitPct = ((hitCount / total) * 100).toFixed(0);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          直方图综合读图：1 分钟跳绳成绩（共 50 人，组距 = 20 次）
        </text>

        <line x1={74} y1={216} x2={410} y2={216} stroke="#334155" strokeWidth={2} />
        <line x1={74} y1={216} x2={74} y2={52} stroke="#334155" strokeWidth={2} />
        <text x={66} y={48} textAnchor="end" fontSize={11} fontWeight={700} fill="#475569">人数</text>

        {GROUPS.map((g, i) => {
          const bw = 60;
          const bx = 86 + i * bw;
          const bh = (g.freq / 18) * 144;
          const isHit = g.low >= threshold;
          return (
            <g key={g.range}>
              <rect
                x={bx}
                y={216 - bh}
                width={bw}
                height={bh}
                fill={isHit ? '#10b981' : '#cbd5e1'}
                stroke="#334155"
                strokeWidth={1.4}
              />
              <text x={bx + bw / 2} y={208 - bh} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={isHit ? '#047857' : '#475569'}>
                {g.freq}
              </text>
              <text x={bx} y={234} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#475569">{g.low}</text>
              {i === GROUPS.length - 1 && (
                <text x={bx + bw} y={234} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#475569">{g.high}</text>
              )}
            </g>
          );
        })}

        {/* Right readout panel */}
        <rect x={436} y={54} width={196} height={192} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={534} y={80} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e293b">区间达标分析</text>
        <text x={534} y={108} textAnchor="middle" fontSize={14} fontWeight={900} fill="#047857">
          达标线：≥ {threshold} 次
        </text>
        <text x={534} y={138} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e3a8a">
          达标人数 = {hitCount} 人
        </text>
        <text x={534} y={166} textAnchor="middle" fontSize={15} fontWeight={900} fill="#0284c7">
          达标率 = {hitCount}÷{total} = {hitPct}%
        </text>
        <text x={534} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#475569">
          总人数 = 4+8+15+13+10 = 50
        </text>
        <text x={534} y={222} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#b45309">
          若全年级 400 人，估计达标
        </text>
        <text x={534} y={238} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b45309">
          400 × {hitPct}% = {Math.round((400 * hitCount) / total)} 人
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>设定达标门槛：</span>
        {[120, 140, 160, 180].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setThreshold(t)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: threshold === t ? '#16a34a' : '#cbd5e1',
              background: threshold === t ? '#16a34a' : '#ffffff',
              color: threshold === t ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            ≥ {t} 次
          </button>
        ))}
      </div>
    </div>
  );
}
