'use client';

import React, { useState } from 'react';

type Quad = 'NE' | 'NW' | 'SE' | 'SW';

const QUAD_INFO: Record<Quad, { label: string; opp: string; sx: number; sy: number }> = {
  NE: { label: '北偏东', opp: '南偏西', sx: 1, sy: -1 },
  NW: { label: '北偏西', opp: '南偏东', sx: -1, sy: -1 },
  SE: { label: '南偏东', opp: '北偏西', sx: 1, sy: 1 },
  SW: { label: '南偏西', opp: '北偏东', sx: -1, sy: 1 },
};

export default function DirectionDistanceLab() {
  const [quad, setQuad] = useState<Quad>('NE');
  const [deg, setDeg] = useState<number>(30); // angle from N/S axis
  const [distM, setDistM] = useState<number>(400); // 100..600 m
  const [reverseView, setReverseView] = useState<boolean>(false);

  const cx = 190;
  const cy = 128;
  const pxPer100m = 16;
  const len = (distM / 100) * pxPer100m;
  const q = QUAD_INFO[quad];
  const rad = (deg * Math.PI) / 180;
  const bx = cx + q.sx * len * Math.sin(rad);
  const by = cy + q.sy * len * Math.cos(rad);

  // Arc showing angle from N/S baseline
  const arcR = 32;
  const ax0 = cx;
  const ay0 = cy + q.sy * arcR;
  const ax1 = cx + q.sx * arcR * Math.sin(rad);
  const ay1 = cy + q.sy * arcR * Math.cos(rad);
  const sweep = (q.sx > 0 && q.sy < 0) || (q.sx < 0 && q.sy > 0) ? 1 : 0;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(Object.keys(QUAD_INFO) as Quad[]).map((k) => (
            <button
              key={k}
              onClick={() => setQuad(k)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: quad === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: quad === k ? '#2563eb' : '#f8fafc',
                color: quad === k ? '#fff' : '#0f172a',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {QUAD_INFO[k].label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setReverseView((r) => !r)}
          style={{
            padding: '6px 12px',
            borderRadius: 999,
            border: '1px solid #f59e0b',
            background: reverseView ? '#f59e0b' : '#fffbeb',
            color: reverseView ? '#fff' : '#92400e',
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {reverseView ? '回到以 A 观测 B' : '切换：以 B 观测 A（相对性）'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 12 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>夹角：{deg}°（从{q.sy < 0 ? '北' : '南'}开始偏）</div>
          <input type="range" min={10} max={80} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>实际距离：{distM} 米（图上 {(distM / 100).toFixed(0)} 格）</div>
          <input type="range" min={100} max={600} step={100} value={distM} onChange={(e) => setDistM(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        <svg viewBox="0 0 380 256" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Range rings */}
          {[2, 4, 6].map((ring) => (
            <circle key={ring} cx={cx} cy={cy} r={ring * pxPer100m} fill="none" stroke="#e2e8f0" strokeWidth={1.2} strokeDasharray="4 4" />
          ))}
          {/* N-S / W-E axes */}
          <line x1={cx} y1={16} x2={cx} y2={240} stroke="#64748b" strokeWidth={1.6} />
          <line x1={48} y1={cy} x2={332} y2={cy} stroke="#64748b" strokeWidth={1.6} />
          <text x={cx} y={12} textAnchor="middle" fontSize={12} fontWeight={800} fill="#334155">北</text>
          <text x={cx} y={252} textAnchor="middle" fontSize={12} fontWeight={800} fill="#334155">南</text>
          <text x={34} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill="#334155">西</text>
          <text x={346} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill="#334155">东</text>

          {/* Angle arc */}
          <path d={`M ${ax0} ${ay0} A ${arcR} ${arcR} 0 0 ${sweep} ${ax1} ${ay1}`} fill="none" stroke="#f59e0b" strokeWidth={2.5} />

          {/* Direction vector */}
          <line
            x1={reverseView ? bx : cx}
            y1={reverseView ? by : cy}
            x2={reverseView ? cx : bx}
            y2={reverseView ? cy : by}
            stroke={reverseView ? '#f59e0b' : '#2563eb'}
            strokeWidth={3.2}
          />
          <circle cx={cx} cy={cy} r={6} fill={reverseView ? '#059669' : '#2563eb'} />
          <circle cx={bx} cy={by} r={6} fill={reverseView ? '#f59e0b' : '#059669'} />
          <text x={cx + (q.sx > 0 ? -12 : 12)} y={cy + 16} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#0f172a">A</text>
          <text x={bx + q.sx * 14} y={by + q.sy * 10 + 4} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">B</text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: reverseView ? '#fffbeb' : '#eff6ff', color: reverseView ? '#92400e' : '#1e3a8a', fontSize: 13.5 }}>
        {!reverseView ? (
          <>以 <strong>A</strong> 为观测点：<strong>B</strong> 在 A 的 <strong>{q.label} {deg}°</strong> 方向 <strong>{distM} 米</strong>处。</>
        ) : (
          <>以 <strong>B</strong> 为观测点：<strong>A</strong> 在 B 的 <strong>{q.opp} {deg}°</strong> 方向 <strong>{distM} 米</strong>处（方向相反，角度距离不变！）。</>
        )}
      </div>
    </div>
  );
}
