'use client';

import React, { useState } from 'react';

interface Slice {
  name: string;
  count: number;
  color: string;
}

export default function PieChartG6Lab() {
  const [counts, setCounts] = useState<number[]>([12, 8, 6, 4]);
  const [selected, setSelected] = useState<number>(0);

  const meta = [
    { name: '乒乓球', color: '#3b82f6' },
    { name: '足球', color: '#10b981' },
    { name: '跳绳', color: '#f59e0b' },
    { name: '其他', color: '#ec4899' },
  ];

  const slices: Slice[] = meta.map((m, i) => ({ ...m, count: counts[i] }));
  const total = counts.reduce((s, v) => s + v, 0) || 1;

  const cx = 135;
  const cy = 115;
  const r = 84;

  let acc = 0;
  const paths = slices.map((sl, i) => {
    const frac = sl.count / total;
    const startAngle = acc * Math.PI * 2 - Math.PI / 2;
    acc += frac;
    const endAngle = acc * Math.PI * 2 - Math.PI / 2;
    const midAngle = (startAngle + endAngle) / 2;
    const shift = selected === i ? 7 : 0;
    const ox = Math.cos(midAngle) * shift;
    const oy = Math.sin(midAngle) * shift;
    const x0 = cx + ox + r * Math.cos(startAngle);
    const y0 = cy + oy + r * Math.sin(startAngle);
    const x1 = cx + ox + r * Math.cos(endAngle);
    const y1 = cy + oy + r * Math.sin(endAngle);
    const large = frac > 0.5 ? 1 : 0;
    const d =
      frac >= 0.999
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx + ox} ${cy + oy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;
    const pct = Math.round(frac * 1000) / 10;
    const deg = Math.round(frac * 360);
    return { ...sl, d, pct, deg };
  });

  const active = paths[selected];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16, alignItems: 'center' }}>
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', textAlign: 'center' }}>
          <svg viewBox="0 0 270 230" style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}>
            {paths.map((p, i) => (
              <path
                key={p.name}
                d={p.d}
                fill={p.color}
                stroke="#ffffff"
                strokeWidth={2}
                onClick={() => setSelected(i)}
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
              />
            ))}
            <text x={135} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155">
              点击扇形查看占比（全班共 {total} 人）
            </text>
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {slices.map((s, i) => (
            <label
              key={s.name}
              onClick={() => setSelected(i)}
              style={{
                background: selected === i ? '#eff6ff' : '#f8fafc',
                border: selected === i ? `1.5px solid ${s.color}` : '1px solid #e2e8f0',
                borderRadius: 10,
                padding: '8px 12px',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                <span>
                  <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: s.color, marginRight: 6 }} />
                  {s.name}：{s.count} 人
                </span>
                <span style={{ color: s.color }}>{paths[i].pct}%（{paths[i].deg}°）</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                value={s.count}
                onChange={(e) => {
                  const next = [...counts];
                  next[i] = Number(e.target.value);
                  setCounts(next);
                  setSelected(i);
                }}
                style={{ width: '100%' }}
              />
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>选中「{active.name}」：</strong>占全班的 <strong>{active.pct}%</strong>，对应圆心角 = 360° × {active.pct}% ≈ <strong>{active.deg}°</strong>（所有扇形相加永远 = 100%、360°）。
      </div>
    </div>
  );
}
