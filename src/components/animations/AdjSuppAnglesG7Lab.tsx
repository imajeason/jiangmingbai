'use client';

import React, { useState } from 'react';

export default function AdjSuppAnglesG7Lab() {
  const [angle1, setAngle1] = useState<number>(55);
  const [broken, setBroken] = useState<boolean>(false);

  const angle2 = 180 - angle1;
  const ox = 180;
  const oy = 128;
  const r = 100;
  const rad = (angle1 * Math.PI) / 180;
  const ax = ox + r * Math.cos(rad);
  const ay = oy - r * Math.sin(rad);
  const leftY = broken ? oy - 24 : oy;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <label style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
          ∠1 = {angle1}°
          <input type="range" min={20} max={160} value={angle1} onChange={(e) => setAngle1(Number(e.target.value))} />
        </label>
        <button
          onClick={() => setBroken((b) => !b)}
          style={{ padding: '6px 14px', borderRadius: 999, border: `1.5px solid ${broken ? '#dc2626' : '#059669'}`, background: broken ? '#fee2e2' : '#ecfdf5', color: broken ? '#991b1b' : '#065f46', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {broken ? '恢复为一条直线（真邻补角）' : '把左边折弯试试（假邻补角！）'}
        </button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 360 156" style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Base line / broken line */}
          <line x1={ox} y1={oy} x2={ox + 125} y2={oy} stroke="#1d4ed8" strokeWidth={3} />
          <line x1={ox} y1={oy} x2={ox - 125} y2={leftY} stroke={broken ? '#dc2626' : '#1d4ed8'} strokeWidth={3} />
          {/* Shared ray */}
          <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#059669" strokeWidth={3} />
          <circle cx={ox} cy={oy} r={5} fill="#0f172a" />
          <text x={ox + 44} y={oy - 14} fontSize={14} fontWeight={800} fill="#1d4ed8">∠1 = {angle1}°</text>
          <text x={ox - 78} y={oy - 18} fontSize={14} fontWeight={800} fill={broken ? '#dc2626' : '#047857'}>
            {broken ? '不是反向延长线！' : `∠2 = ${angle2}°`}
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: broken ? '#fef2f2' : '#ecfdf5', color: broken ? '#991b1b' : '#065f46', fontSize: 13.5 }}>
        {!broken ? (
          <>✓ <strong>是邻补角！</strong>公共顶点 + 公共绿边 + 另一边互为反向延长线 → ∠1 + ∠2 = {angle1}° + {angle2}° = <strong>180°</strong>。</>
        ) : (
          <>✗ <strong>不是邻补角！</strong>虽然有公共顶点和公共边，但另外两条边没有组成一条直线（不是反向延长线）！</>
        )}
      </div>
    </div>
  );
}
