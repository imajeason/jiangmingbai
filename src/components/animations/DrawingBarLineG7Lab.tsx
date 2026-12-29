'use client';

import React, { useState } from 'react';

const DATA = [
  { label: '周一', val: 18 },
  { label: '周二', val: 26 },
  { label: '周三', val: 34 },
  { label: '周四', val: 29 },
  { label: '周五', val: 42 },
];

export default function DrawingBarLineG7Lab() {
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [yMax, setYMax] = useState<number>(50);

  const ticks = 5;
  const stepVal = yMax / ticks;
  const mapY = (v: number) => 214 - Math.min(1, v / yMax) * 144;
  const quality = yMax === 50 ? '最合适（最高柱占约 84%，刻度整洁！）' : yMax < 45 ? '⚠️ 纵轴太小，周五 42 会顶出图外！' : '纵轴过大，图形被压扁，变化细节不明显！';

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          规范绘制条形图与折线图：选好纵轴刻度，图形才舒展清晰！
        </text>

        {/* Grid & Y axis */}
        <line x1={82} y1={214} x2={590} y2={214} stroke="#334155" strokeWidth={2} />
        <line x1={82} y1={214} x2={82} y2={58} stroke="#334155" strokeWidth={2} />
        {Array.from({ length: ticks + 1 }, (_, i) => {
          const val = i * stepVal;
          const y = 214 - (i / ticks) * 144;
          return (
            <g key={i}>
              <line x1={82} y1={y} x2={586} y2={y} stroke="#e2e8f0" strokeWidth={1} />
              <text x={72} y={y + 4} textAnchor="end" fontSize={11} fontWeight={700} fill="#475569">{val}</text>
            </g>
          );
        })}

        {chartType === 'bar' ? (
          DATA.map((d, i) => {
            const bx = 122 + i * 92;
            const overflow = d.val > yMax;
            const y = mapY(d.val);
            return (
              <g key={d.label}>
                <rect x={bx} y={y} width={44} height={214 - y} rx={5} fill={overflow ? '#e11d48' : '#3b82f6'} />
                <text x={bx + 22} y={y - 6} textAnchor="middle" fontSize={12} fontWeight={800} fill={overflow ? '#be123c' : '#1d4ed8'}>
                  {d.val}{overflow ? '!' : ''}
                </text>
                <text x={bx + 22} y={232} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{d.label}</text>
              </g>
            );
          })
        ) : (
          <>
            <polyline
              fill="none"
              stroke="#0284c7"
              strokeWidth={3}
              points={DATA.map((d, i) => `${144 + i * 92},${mapY(d.val)}`).join(' ')}
            />
            {DATA.map((d, i) => {
              const cx = 144 + i * 92;
              const cy = mapY(d.val);
              const overflow = d.val > yMax;
              return (
                <g key={d.label}>
                  <circle cx={cx} cy={cy} r={6} fill={overflow ? '#e11d48' : '#0284c7'} stroke="#ffffff" strokeWidth={2} />
                  <text x={cx} y={cy - 10} textAnchor="middle" fontSize={12} fontWeight={800} fill={overflow ? '#be123c' : '#0369a1'}>{d.val}</text>
                  <text x={cx} y={232} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{d.label}</text>
                </g>
              );
            })}
          </>
        )}

        {/* Evaluation bar */}
        <rect x={44} y={244} width={572} height={32} rx={8} fill={yMax === 50 ? '#dcfce7' : '#fef3c7'} stroke={yMax === 50 ? '#16a34a' : '#f59e0b'} />
        <text x={330} y={265} textAnchor="middle" fontSize={13} fontWeight={800} fill={yMax === 50 ? '#15803d' : '#b45309'}>
          纵轴上限 = {yMax}（每格 {stepVal}）：{quality}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setChartType('bar')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: chartType === 'bar' ? '#0284c7' : '#cbd5e1',
            background: chartType === 'bar' ? '#0284c7' : '#ffffff',
            color: chartType === 'bar' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          条形图模式
        </button>
        <button
          type="button"
          onClick={() => setChartType('line')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: chartType === 'line' ? '#0284c7' : '#cbd5e1',
            background: chartType === 'line' ? '#0284c7' : '#ffffff',
            color: chartType === 'line' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          折线图模式
        </button>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {[40, 50, 100, 200].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setYMax(m)}
              style={{
                padding: '5px 10px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: yMax === m ? '#16a34a' : '#cbd5e1',
                background: yMax === m ? '#16a34a' : '#ffffff',
                color: yMax === m ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              纵轴上限 {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
