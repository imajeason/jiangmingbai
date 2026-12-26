'use client';

import React, { useState } from 'react';

type ProofRule = 'corr' | 'alt' | 'co';

export default function ParallelProofG7Lab() {
  const [rule, setRule] = useState<ProofRule>('corr');
  const [topAngle, setTopAngle] = useState<number>(50); // 直线 l1 与截线夹角

  const fixedBase = 65; // 下方固定角 ∠2 = 65°
  const targetAngle = rule === 'co' ? 180 - fixedBase : fixedBase;
  const isParallel = topAngle === targetAngle;

  // 截线固定 65° 斜向右上：从下交点 B(180, 148) 经过上交点 A(214, 75)
  const bx = 180, by = 148;
  const ax = 214, ay = 75;
  // 截线倾角约 65°（相对水平向右向上）
  const tiltDeg = rule === 'co' ? (180 - topAngle) - fixedBase : topAngle - fixedBase;
  const rad = (tiltDeg * Math.PI) / 180;
  const len = 135;

  const a1x = ax - len * Math.cos(rad);
  const a1y = ay + len * Math.sin(rad);
  const a2x = ax + len * Math.cos(rad);
  const a2y = ay - len * Math.sin(rad);

  const ruleText =
    rule === 'corr'
      ? `判定 1（同位角相等）：当 ∠1 = ∠2 = ${fixedBase}° 时，l₁ ∥ l₂`
      : rule === 'alt'
        ? `判定 2（内错角相等）：当 ∠3 = ∠2 = ${fixedBase}° 时，l₁ ∥ l₂`
        : `判定 3（同旁内角互补）：当 ∠4 + ∠2 = 180°（即 ∠4 = ${180 - fixedBase}°）时，l₁ ∥ l₂`;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => { setRule('corr'); setTopAngle(50); }}
          style={{
            padding: '7px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: rule === 'corr' ? '#2563eb' : '#f8fafc', color: rule === 'corr' ? '#ffffff' : '#334155',
          }}
        >
          判定 1：同位角相等
        </button>
        <button
          type="button"
          onClick={() => { setRule('alt'); setTopAngle(50); }}
          style={{
            padding: '7px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: rule === 'alt' ? '#059669' : '#f8fafc', color: rule === 'alt' ? '#ffffff' : '#334155',
          }}
        >
          判定 2：内错角相等
        </button>
        <button
          type="button"
          onClick={() => { setRule('co'); setTopAngle(100); }}
          style={{
            padding: '7px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: rule === 'co' ? '#d97706' : '#f8fafc', color: rule === 'co' ? '#ffffff' : '#334155',
          }}
        >
          判定 3：同旁内角互补
        </button>
      </div>

      {/* 动画主舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 206" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 截线 */}
          <line x1={154} y1={202} x2={244} y2={12} stroke="#64748b" strokeWidth={2.8} />
          {/* 固定下直线 l2 */}
          <line x1={40} y1={by} x2={340} y2={by} stroke="#1d4ed8" strokeWidth={3.5} />
          <text x={346} y={by + 4} fontSize={13} fontWeight={800} fill="#1d4ed8">l₂</text>

          {/* 可调上直线 l1 */}
          <line x1={a1x} y1={a1y} x2={a2x} y2={a2y} stroke={isParallel ? '#10b981' : '#ef4444'} strokeWidth={3.5} />
          <text x={a2x + 6} y={a2y + 4} fontSize={13} fontWeight={800} fill={isParallel ? '#059669' : '#dc2626'}>l₁</text>

          {/* 交点 */}
          <circle cx={ax} cy={ay} r={4.5} fill="#0f172a" />
          <circle cx={bx} cy={by} r={4.5} fill="#0f172a" />

          {/* 角度标注 */}
          <text x={bx + 34} y={by - 12} fontSize={13} fontWeight={800} fill="#1d4ed8">∠2 = {fixedBase}°</text>
          {rule === 'corr' && (
            <text x={ax + 34} y={ay - 12} fontSize={13} fontWeight={800} fill={isParallel ? '#059669' : '#dc2626'}>
              ∠1 = {topAngle}°
            </text>
          )}
          {rule === 'alt' && (
            <text x={ax - 44} y={ay + 24} fontSize={13} fontWeight={800} fill={isParallel ? '#059669' : '#dc2626'}>
              ∠3 = {topAngle}°
            </text>
          )}
          {rule === 'co' && (
            <text x={ax + 34} y={ay + 24} fontSize={13} fontWeight={800} fill={isParallel ? '#059669' : '#dc2626'}>
              ∠4 = {topAngle}°
            </text>
          )}

          {isParallel && (
            <text x={96} y={114} fontSize={14} fontWeight={800} fill="#059669">✓ l₁ ∥ l₂！</text>
          )}
        </svg>
      </div>

      {/* 紧贴画布正下方的调角滑块 */}
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontWeight: 700, marginBottom: 6 }}>
          <span>转动上方直线 l₁ 调角度（当前 {topAngle}°）</span>
          <button
            type="button"
            onClick={() => setTopAngle(targetAngle)}
            style={{ padding: '2px 10px', borderRadius: 999, border: '1px solid #10b981', background: '#ecfdf5', color: '#047857', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
          >
            调到 {targetAngle}°（达标平行）
          </button>
        </div>
        <input
          type="range"
          min={rule === 'co' ? 85 : 35}
          max={rule === 'co' ? 145 : 95}
          value={topAngle}
          onChange={(e) => setTopAngle(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </label>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: isParallel ? '#ecfdf5' : '#eff6ff', color: isParallel ? '#065f46' : '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>因果方向（由角推线）：</strong>{ruleText}
        <br />
        {isParallel
          ? '✓ 条件满足！写证明时记住“由角的关系 → 推出两直线平行”。'
          : `当前未满足条件（还差 ${Math.abs(topAngle - targetAngle)}°），两直线延长后会相交。`}
      </div>
    </div>
  );
}
