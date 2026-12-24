'use client';

import React, { useState } from 'react';

export default function CompSuppAnglesG7Lab() {
  const [alpha, setAlpha] = useState<number>(35);

  const hasComp = alpha < 90;
  const comp = 90 - alpha;
  const supp = 180 - alpha;

  const ox = 160;
  const oy = 140;
  const r = 95;
  const rad = (alpha * Math.PI) / 180;
  const ax = ox + r * Math.cos(rad);
  const ay = oy - r * Math.sin(rad);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 14 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          拖动角 α = {alpha}°（观察它的余角与补角同步变化！）
        </div>
        <input type="range" min={10} max={165} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 320 165" style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Straight line 180 */}
          <line x1={ox - r} y1={oy} x2={ox + r} y2={oy} stroke="#64748b" strokeWidth={2.5} />
          {/* Right angle reference 90 */}
          <line x1={ox} y1={oy} x2={ox} y2={oy - r} stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 3" />
          {/* Alpha sector */}
          <path d={`M ${ox} ${oy} L ${ox + 56} ${oy} A 56 56 0 ${alpha > 180 ? 1 : 0} 0 ${ox + 56 * Math.cos(rad)} ${oy - 56 * Math.sin(rad)} Z`} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2} />
          {/* Comp sector if acute */}
          {hasComp && (
            <path d={`M ${ox} ${oy} L ${ox + 44 * Math.cos(rad)} ${oy - 44 * Math.sin(rad)} A 44 44 0 0 0 ${ox} ${oy - 44} Z`} fill="#fde68a" stroke="#d97706" strokeWidth={2} />
          )}
          {/* Supp sector */}
          <path d={`M ${ox} ${oy} L ${ox + 34 * Math.cos(rad)} ${oy - 34 * Math.sin(rad)} A 34 34 0 0 0 ${ox - 34} ${oy} Z`} fill="#a7f3d0" fillOpacity={0.75} stroke="#059669" strokeWidth={2} />
          {/* Ray */}
          <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#1d4ed8" strokeWidth={3} />
          <circle cx={ox} cy={oy} r={4.5} fill="#0f172a" />
          <text x={ox} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">90° 竖线</text>
          <text x={ox + 72} y={oy + 18} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">α = {alpha}°</text>
          <text x={ox - 66} y={oy + 18} textAnchor="middle" fontSize={12} fontWeight={800} fill="#047857">补角 = {supp}°</text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
        <div style={{ background: hasComp ? '#fffbeb' : '#fef2f2', borderRadius: 10, padding: 12, color: hasComp ? '#92400e' : '#991b1b', fontSize: 13.5 }}>
          <strong>余角（90° - α）：</strong>{hasComp ? `${comp}°` : '不存在！（只有锐角有余角）'}
        </div>
        <div style={{ background: '#ecfdf5', borderRadius: 10, padding: 12, color: '#065f46', fontSize: 13.5 }}>
          <strong>补角（180° - α）：</strong>{supp}°{hasComp ? `（比余角大 90°！）` : ''}
        </div>
      </div>
    </div>
  );
}
