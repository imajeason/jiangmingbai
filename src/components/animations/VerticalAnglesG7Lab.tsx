'use client';

import React, { useState } from 'react';

export default function VerticalAnglesG7Lab() {
  const [angle1, setAngle1] = useState<number>(48);

  const angle2 = 180 - angle1;
  const cx = 180;
  const cy = 96;
  const len = 110;
  const rad = (angle1 * Math.PI) / 180;
  const dx = len * Math.cos(rad);
  const dy = len * Math.sin(rad);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          转动剪刀（改变夹角）：∠1 = {angle1}° → 对顶角 ∠3 = <strong>{angle1}°</strong>，邻补角 ∠2 = ∠4 = <strong>{angle2}°</strong>
        </div>
        <input type="range" min={20} max={160} value={angle1} onChange={(e) => setAngle1(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 360 192" style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Horizontal line */}
          <line x1={cx - len} y1={cy} x2={cx + len} y2={cy} stroke="#1d4ed8" strokeWidth={3} />
          {/* Slanted line */}
          <line x1={cx - dx} y1={cy + dy} x2={cx + dx} y2={cy - dy} stroke="#059669" strokeWidth={3} />
          <circle cx={cx} cy={cy} r={5} fill="#0f172a" />

          {/* Vertical angle 1 (right-top) and 3 (left-bottom) */}
          <text x={cx + 52} y={cy - 12} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#dc2626">∠1 = {angle1}°</text>
          <text x={cx - 52} y={cy + 24} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#dc2626">∠3 = {angle1}°</text>
          {/* Vertical angle 2 (top-left) and 4 (bottom-right) */}
          <text x={cx - 18} y={cy - 44} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">∠2 = {angle2}°</text>
          <text x={cx + 18} y={cy + 56} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">∠4 = {angle2}°</text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>一句话证明：</strong>因为 ∠1 + ∠2 = 180°，∠3 + ∠2 = 180°，根据“<strong>同角的补角相等</strong>”，立得 <strong>∠1 = ∠3</strong>！
      </div>
    </div>
  );
}
