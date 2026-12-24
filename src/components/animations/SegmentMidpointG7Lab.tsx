'use client';

import React, { useState } from 'react';

export default function SegmentMidpointG7Lab() {
  const [abLen, setAbLen] = useState<number>(12);
  const [cPos, setCPos] = useState<number>(4); // position of C along line (0..18, AB is 0..abLen)

  const mPos = cPos / 2;
  const nPos = (cPos + abLen) / 2;
  const mnLen = Math.round(Math.abs(nPos - mPos) * 10) / 10;
  const isInside = cPos >= 0 && cPos <= abLen;

  const xOf = (v: number) => 34 + (v / 18) * 392;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>线段 AB 总长：{abLen} cm</div>
          <input type="range" min={6} max={14} step={2} value={abLen} onChange={(e) => setAbLen(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>
            拖动动点 C 位置：{cPos} cm（{isInside ? '在线段 AB 上' : '在 AB 延长线上！'}）
          </div>
          <input type="range" min={1} max={17} step={0.5} value={cPos} onChange={(e) => setCPos(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 460 120" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Full line */}
          <line x1={20} y1={66} x2={440} y2={66} stroke="#cbd5e1" strokeWidth={3} />
          {/* Segment AB */}
          <line x1={xOf(0)} y1={66} x2={xOf(abLen)} y2={66} stroke="#2563eb" strokeWidth={5} />
          {/* Segment MN highlight */}
          <line x1={xOf(mPos)} y1={40} x2={xOf(nPos)} y2={40} stroke="#059669" strokeWidth={5} strokeLinecap="round" />
          <text x={(xOf(mPos) + xOf(nPos)) / 2} y={28} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#047857">
            双中点距离 MN = {mnLen} cm（永远 = AB/2！）
          </text>

          {/* Points A, B, C, M, N */}
          {[
            { x: xOf(0), label: 'A', color: '#1d4ed8', dy: 24 },
            { x: xOf(abLen), label: 'B', color: '#1d4ed8', dy: 24 },
            { x: xOf(cPos), label: 'C', color: '#dc2626', dy: 40 },
            { x: xOf(mPos), label: 'M', color: '#059669', dy: -10 },
            { x: xOf(nPos), label: 'N', color: '#059669', dy: -10 },
          ].map((p) => (
            <g key={p.label}>
              <circle cx={p.x} cy={66} r={p.label === 'C' ? 7 : 5.5} fill={p.color} stroke="#fff" strokeWidth={1.8} />
              <text x={p.x} y={66 + p.dy} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={p.color}>
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13.5 }}>
        <strong>神奇的“双中点模型”：</strong>M 是 AC 中点，N 是 BC 中点。无论把 C 拖到 AB 内部还是延长线上，<strong>MN 永远等于 ½AB = {mnLen} cm</strong>！
      </div>
    </div>
  );
}
