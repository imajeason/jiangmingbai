'use client';

import React, { useState } from 'react';

export default function DegMinSecG7Lab() {
  const [deg, setDeg] = useState<number>(35);
  const [min, setMin] = useState<number>(24);
  const [sec, setSec] = useState<number>(0);

  const decimalDeg = Math.round((deg + min / 60 + sec / 3600) * 10000) / 10000;
  const fracPart = Math.round((decimalDeg - deg) * 10000) / 10000;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>度（°）：{deg}°</div>
          <input type="range" min={0} max={179} value={deg} onChange={(e) => setDeg(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#065f46', marginBottom: 4 }}>分（′，满 60 进 1°）：{min}′</div>
          <input type="range" min={0} max={59} value={min} onChange={(e) => setMin(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>秒（″，满 60 进 1′）：{sec}″</div>
          <input type="range" min={0} max={59} step={6} value={sec} onChange={(e) => setSec(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1.5px solid #93c5fd', textAlign: 'center' }}>
          <div style={{ fontSize: 12.5, color: '#475569' }}>度、分、秒形式（60 进制）</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#1d4ed8', marginTop: 4 }}>
            {deg}° {min}′ {sec}″
          </div>
        </div>
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1.5px solid #86efac', textAlign: 'center' }}>
          <div style={{ fontSize: 12.5, color: '#475569' }}>十进制小数形式（度）</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#047857', marginTop: 4 }}>
            {decimalDeg}°
          </div>
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <div><strong>正向换算（小数→分秒）：</strong>{fracPart}° × 60 = <strong>{(fracPart * 60).toFixed(2).replace(/\.?0+$/, '')}′</strong>（千万别按 100 进制乘 100！）</div>
        <div style={{ fontSize: 12.5, color: '#0369a1' }}><strong>逆向换算（分秒→小数）：</strong>{deg} + {min}/60 + {sec}/3600 = <strong>{decimalDeg}°</strong></div>
      </div>
    </div>
  );
}
