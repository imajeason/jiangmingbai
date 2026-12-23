'use client';

import React, { useState } from 'react';

const SCALES = [
  { label: '1 : 2（缩小一半）', k: 0.5 },
  { label: '1 : 1（原图）', k: 1 },
  { label: '2 : 1（放大 2 倍）', k: 2 },
  { label: '3 : 1（放大 3 倍）', k: 3 },
];

export default function ScaleEnlargeReduceLab() {
  const [scaleIdx, setScaleIdx] = useState<number>(2);
  const [shape, setShape] = useState<'rect' | 'tri'>('tri');

  const k = SCALES[scaleIdx].k;
  const gridPx = 22;
  const baseW = 3; // grid units
  const baseH = 2; // grid units

  const origW = baseW * gridPx;
  const origH = baseH * gridPx;
  const newW = baseW * k * gridPx;
  const newH = baseH * k * gridPx;

  const baseArea = shape === 'rect' ? baseW * baseH : (baseW * baseH) / 2;
  const newArea = baseArea * k * k;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {SCALES.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setScaleIdx(i)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: scaleIdx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: scaleIdx === i ? '#2563eb' : '#f8fafc',
                color: scaleIdx === i ? '#fff' : '#0f172a',
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={() => setShape('tri')}
            style={{ padding: '5px 10px', borderRadius: 8, border: '1px solid #cbd5e1', background: shape === 'tri' ? '#0f172a' : '#f8fafc', color: shape === 'tri' ? '#fff' : '#334155', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
          >
            直角三角形
          </button>
          <button
            onClick={() => setShape('rect')}
            style={{ padding: '5px 10px', borderRadius: 8, border: '1px solid #cbd5e1', background: shape === 'rect' ? '#0f172a' : '#f8fafc', color: shape === 'rect' ? '#fff' : '#334155', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
          >
            长方形
          </button>
        </div>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 460 190" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Grid lines */}
          {Array.from({ length: 22 }).map((_, c) => (
            <line key={`v-${c}`} x1={c * gridPx} y1={0} x2={c * gridPx} y2={190} stroke="#e2e8f0" strokeWidth={1} />
          ))}
          {Array.from({ length: 10 }).map((_, r) => (
            <line key={`h-${r}`} x1={0} y1={r * gridPx} x2={460} y2={r * gridPx} stroke="#e2e8f0" strokeWidth={1} />
          ))}

          {/* Original shape */}
          {shape === 'rect' ? (
            <rect x={22} y={154 - origH} width={origW} height={origH} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2.5} />
          ) : (
            <polygon points={`22,154 ${22 + origW},154 22,${154 - origH}`} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2.5} />
          )}
          <text x={22 + origW / 2} y={172} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">
            原图（底{baseW} 高{baseH}）
          </text>

          {/* Scaled shape */}
          {shape === 'rect' ? (
            <rect x={154} y={154 - newH} width={newW} height={newH} fill="#6ee7b7" stroke="#047857" strokeWidth={2.5} />
          ) : (
            <polygon points={`154,154 ${154 + newW},154 154,${154 - newH}`} fill="#6ee7b7" stroke="#047857" strokeWidth={2.5} />
          )}
          <text x={154 + newW / 2} y={172} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
            变化后（底{baseW * k} 高{baseH * k}）
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' }}>
        <span>边长与周长：<strong>× {k}</strong></span>
        <span>面积变化：<strong>{baseArea} → {newArea}（× {k * k}！）</strong></span>
        <span>角度大小：<strong>完全不变！</strong></span>
      </div>
    </div>
  );
}
