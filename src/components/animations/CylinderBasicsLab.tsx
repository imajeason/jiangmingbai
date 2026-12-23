'use client';

import React, { useState } from 'react';

export default function CylinderBasicsLab() {
  const [unfold, setUnfold] = useState<boolean>(false);
  const [radius, setRadius] = useState<number>(3);
  const [height, setHeight] = useState<number>(8);

  const circumference = Math.round(2 * 3.14 * radius * 100) / 100;
  const isSquare = Math.abs(circumference - height) < 0.8;

  // Dynamic 3D cylinder dimensions (anchored near bottom of viewBox 320x230)
  const solidScale = 6.2; // 1 cm -> 6.2 px for height (4..20cm => 24.8..124px)
  const rPx = Math.min(76, Math.max(18, radius * 14));
  const ryPx = Math.round(rPx * 0.28);
  const hPx = Math.min(132, Math.max(28, Math.round(height * solidScale)));
  const cx = 160;
  const bottomY = 182;
  const topY = bottomY - hPx;

  // Dynamic unfolded net dimensions using ONE unified scale so square really looks square!
  const netMaxW = 300;
  const netMaxH = 110;
  const netScale = Math.min(netMaxW / (2 * Math.PI * 5), netMaxH / 20); // ~5.5 px/cm
  const rectW = Math.max(36, Math.round(2 * 3.14 * radius * netScale));
  const rectH = Math.max(22, Math.round(height * netScale));
  const circleR = Math.max(8, Math.round(radius * netScale));
  const rectX = Math.round(210 - rectW / 2);
  const rectY = Math.round(112 - rectH / 2);
  const topCircleY = rectY - circleR - 2;
  const bottomCircleY = rectY + rectH + circleR + 2;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setUnfold(false)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: !unfold ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: !unfold ? '#2563eb' : '#f8fafc',
              color: !unfold ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            立体圆柱
          </button>
          <button
            onClick={() => setUnfold(true)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: unfold ? '1.5px solid #059669' : '1px solid #cbd5e1',
              background: unfold ? '#059669' : '#f8fafc',
              color: unfold ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            沿高剪开 → 展开图
          </button>
        </div>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 13 }}>
          <label>
            半径 r={radius}cm{' '}
            <input type="range" min={1} max={5} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
          </label>
          <label>
            高 h={height}cm{' '}
            <input type="range" min={4} max={20} value={height} onChange={(e) => setHeight(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        {!unfold ? (
          <svg viewBox="0 0 320 230" style={{ width: '100%', maxWidth: 400, height: 'auto', display: 'block', margin: '0 auto' }}>
            {/* Cylinder side body */}
            <rect
              x={cx - rPx}
              y={topY}
              width={rPx * 2}
              height={hPx}
              fill="#93c5fd"
              stroke="#1e3a8a"
              strokeWidth={2}
            />
            {/* Bottom base */}
            <ellipse cx={cx} cy={bottomY} rx={rPx} ry={ryPx} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={2} />
            {/* Top base */}
            <ellipse cx={cx} cy={topY} rx={rPx} ry={ryPx} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
            {/* Height line */}
            <line x1={cx} y1={topY} x2={cx} y2={bottomY} stroke="#ef4444" strokeWidth={2.5} strokeDasharray="5 4" />
            <circle cx={cx} cy={topY} r={3.5} fill="#ef4444" />
            <circle cx={cx} cy={bottomY} r={3.5} fill="#ef4444" />
            {/* Radius line on top */}
            <line x1={cx} y1={topY} x2={cx + rPx} y2={topY} stroke="#0f172a" strokeWidth={2} />
            <text x={cx + rPx / 2} y={topY - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#0f172a">
              r={radius}cm
            </text>
            {/* Labels */}
            <text x={cx + rPx + 10} y={Math.round((topY + bottomY) / 2 + 4)} fontSize={12.5} fontWeight={800} fill="#991b1b">
              h={height}cm
            </text>
            <text x={cx} y={Math.max(18, topY - ryPx - 8)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">
              上底面（圆）
            </text>
            <text x={cx} y={Math.min(222, bottomY + ryPx + 18)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">
              下底面（完全相同的圆）
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 420 230" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
            {/* Top circle */}
            <circle cx={rectX + Math.min(rectW * 0.25, rectW / 2)} cy={topCircleY} r={circleR} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={1.8} />
            {/* Unfolded lateral rectangle (unified scale!) */}
            <rect
              x={rectX}
              y={rectY}
              width={rectW}
              height={rectH}
              rx={3}
              fill={isSquare ? '#fef08a' : '#bbf7d0'}
              stroke={isSquare ? '#ca8a04' : '#047857'}
              strokeWidth={2.2}
            />
            {/* Bottom circle */}
            <circle cx={rectX + Math.max(rectW * 0.75, rectW / 2)} cy={bottomCircleY} r={circleR} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={1.8} />
            {/* Width (circumference) label */}
            <text x={210} y={Math.max(14, rectY - circleR * 2 - 8)} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={isSquare ? '#854d0e' : '#065f46'}>
              {isSquare ? '正方形！' : '长方形：'}底面周长 2πr = {circumference} cm
            </text>
            {/* Height label on right */}
            <text x={rectX + rectW + 10} y={rectY + rectH / 2 + 4} fontSize={12} fill="#991b1b" fontWeight={700}>
              h={height}cm
            </text>
          </svg>
        )}
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        底面周长 C = 2 × 3.14 × {radius} = <strong>{circumference} cm</strong> ｜ 高 h = <strong>{height} cm</strong>
        {isSquare && <span style={{ color: '#047857', fontWeight: 700 }}> ｜ 底面周长 ≈ 高，侧面展开图近似正方形！</span>}
      </div>
    </div>
  );
}
