'use client';

import React, { useState } from 'react';

export default function CylinderBasicsLab() {
  const [unfold, setUnfold] = useState<boolean>(false);
  const [radius, setRadius] = useState<number>(3);
  const [height, setHeight] = useState<number>(8);

  const circumference = Math.round(2 * 3.14 * radius * 100) / 100;
  const isSquare = Math.abs(circumference - height) < 0.8;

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
          <svg viewBox="0 0 320 200" style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block', margin: '0 auto' }}>
            {/* Cylinder body */}
            <rect x={100} y={48} width={120} height={110} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2} />
            <ellipse cx={160} cy={48} rx={60} ry={18} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
            <ellipse cx={160} cy={158} rx={60} ry={18} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={2} />
            {/* Height line */}
            <line x1={160} y1={48} x2={160} y2={158} stroke="#ef4444" strokeWidth={2.5} strokeDasharray="5 4" />
            <text x={168} y={108} fontSize={12.5} fontWeight={800} fill="#991b1b">高 h={height}cm</text>
            <text x={160} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">上底面（圆）</text>
            <text x={160} y={192} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">下底面（完全相同的圆）</text>
          </svg>
        ) : (
          <svg viewBox="0 0 420 210" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
            <circle cx={140} cy={38} r={24} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
            <rect x={80} y={66} width={260} height={82} rx={4} fill="#bbf7d0" stroke="#047857" strokeWidth={2.5} />
            <circle cx={280} cy={176} r={24} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={2} />
            <text x={210} y={102} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#065f46">
              长 = 底面周长 2πr = {circumference} cm
            </text>
            <text x={210} y={126} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#047857">
              宽 = 圆柱高 h = {height} cm
            </text>
            <text x={365} y={110} textAnchor="middle" fontSize={12} fill="#991b1b" fontWeight={700}>h</text>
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
