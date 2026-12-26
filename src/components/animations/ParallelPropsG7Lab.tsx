'use client';

import React, { useState } from 'react';

type PropMode = 'corr' | 'alt' | 'co';

export default function ParallelPropsG7Lab() {
  const [angle, setAngle] = useState<number>(62);
  const [mode, setMode] = useState<PropMode>('corr');

  const supp = 180 - angle;
  // 两条严格平行的水平线 y1=64, y2=144
  const y1 = 64;
  const y2 = 144;
  const cx = 190;
  const cy = 104;
  const rad = (angle * Math.PI) / 180;
  const halfLen = 104;
  // 截线过中心 (cx, cy)，倾角 angle（相对水平向右向上）
  const tx1 = cx - halfLen * Math.cos(rad);
  const ty1 = cy + halfLen * Math.sin(rad);
  const tx2 = cx + halfLen * Math.cos(rad);
  const ty2 = cy - halfLen * Math.sin(rad);

  // 上下交点 x 坐标
  const dxLine = (cy - y1) / Math.tan(rad);
  const ax = cx + dxLine;
  const bx = cx - dxLine;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 三条性质切换 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => setMode('corr')}
          style={{
            padding: '7px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: mode === 'corr' ? '#2563eb' : '#f8fafc', color: mode === 'corr' ? '#ffffff' : '#334155',
          }}
        >
          性质 1：同位角相等
        </button>
        <button
          type="button"
          onClick={() => setMode('alt')}
          style={{
            padding: '7px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: mode === 'alt' ? '#059669' : '#f8fafc', color: mode === 'alt' ? '#ffffff' : '#334155',
          }}
        >
          性质 2：内错角相等
        </button>
        <button
          type="button"
          onClick={() => setMode('co')}
          style={{
            padding: '7px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: mode === 'co' ? '#d97706' : '#f8fafc', color: mode === 'co' ? '#ffffff' : '#334155',
          }}
        >
          性质 3：同旁内角互补
        </button>
      </div>

      {/* 动画主舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 206" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 两条严格平行线 l1 ∥ l2 */}
          <line x1={26} y1={y1} x2={354} y2={y1} stroke="#10b981" strokeWidth={3.5} />
          <line x1={26} y1={y2} x2={354} y2={y2} stroke="#10b981" strokeWidth={3.5} />
          <text x={358} y={y1 + 4} fontSize={13} fontWeight={800} fill="#059669">l₁</text>
          <text x={358} y={y2 + 4} fontSize={13} fontWeight={800} fill="#059669">l₂</text>
          <text x={32} y={y1 - 8} fontSize={12} fontWeight={800} fill="#059669">已知条件：l₁ ∥ l₂</text>

          {/* 可转动截线 */}
          <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke="#1d4ed8" strokeWidth={3} />
          <circle cx={ax} cy={y1} r={4.5} fill="#0f172a" />
          <circle cx={bx} cy={y2} r={4.5} fill="#0f172a" />

          {/* 动态角度联动标注 */}
          {mode === 'corr' && (
            <>
              <text x={ax + 34} y={y1 - 12} fontSize={13.5} fontWeight={800} fill="#2563eb">∠1 = {angle}°</text>
              <text x={bx + 34} y={y2 - 12} fontSize={13.5} fontWeight={800} fill="#2563eb">∠5 = {angle}°</text>
            </>
          )}
          {mode === 'alt' && (
            <>
              <text x={ax - 44} y={y1 + 24} fontSize={13.5} fontWeight={800} fill="#059669">∠3 = {angle}°</text>
              <text x={bx + 34} y={y2 - 12} fontSize={13.5} fontWeight={800} fill="#059669">∠5 = {angle}°</text>
            </>
          )}
          {mode === 'co' && (
            <>
              <text x={ax + 36} y={y1 + 24} fontSize={13.5} fontWeight={800} fill="#d97706">∠4 = {supp}°</text>
              <text x={bx + 34} y={y2 - 12} fontSize={13.5} fontWeight={800} fill="#d97706">∠5 = {angle}°</text>
            </>
          )}
        </svg>
      </div>

      {/* 紧贴画布正下方的截线角度滑块 */}
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          转动截线（∠5 = {angle}°）：
          {mode === 'corr' && ` 同位角同步保持 ∠1 = ∠5 = ${angle}°`}
          {mode === 'alt' && ` 内错角同步保持 ∠3 = ∠5 = ${angle}°`}
          {mode === 'co' && ` 同旁内角同步互补 ${supp}° + ${angle}° = 180°`}
        </div>
        <input type="range" min={32} max={148} value={angle} onChange={(e) => setAngle(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      {/* 判定 vs 性质 一眼区分卡 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ flex: '1 1 200px', padding: '10px 12px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13, lineHeight: 1.55 }}>
          <strong>本节【性质】（由线推角）：</strong>
          <br />已知 <strong>l₁ ∥ l₂</strong> → 推出角相等 / 互补
        </div>
        <div style={{ flex: '1 1 200px', padding: '10px 12px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13, lineHeight: 1.55 }}>
          <strong>对比【判定】（由角推线）：</strong>
          <br />已知 <strong>角相等 / 互补</strong> → 推出 l₁ ∥ l₂
        </div>
      </div>
    </div>
  );
}
