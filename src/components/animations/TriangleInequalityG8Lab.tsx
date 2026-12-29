'use client';

import React, { useState } from 'react';

export default function TriangleInequalityG8Lab() {
  // Base side c = 8 (fixed visually), side a = 5, adjustable side b (1..14)
  const [b, setB] = useState<number>(6);
  const a = 5;
  const c = 8;

  const minB = Math.abs(c - a); // 3
  const maxB = c + a; // 13
  const canForm = b > minB && b < maxB;

  // Compute vertex A if valid (B at (170, 196), C at (450, 196), scale 35px per unit -> BC = 280px)
  const scale = 32;
  const bx = 180;
  const by = 198;
  const cx = bx + c * scale; // 436
  const cy = 198;

  let ax = 0;
  let ay = 0;
  if (canForm) {
    // Law of cosines for angle at B: cosB = (c^2 + a^2 - b^2) / (2*c*a)
    const cosB = (c * c + a * a - b * b) / (2 * c * a);
    const sinB = Math.sqrt(Math.max(0, 1 - cosB * cosB));
    ax = bx + a * scale * cosB;
    ay = by - a * scale * sinB;
  }

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形三边关系：|a - c| &lt; b &lt; a + c（固定底边 c=8、左边 a=5，拖动右边 b）
        </text>

        {/* Base segment BC */}
        <line x1={bx} y1={by} x2={cx} y2={cy} stroke="#1e293b" strokeWidth={4} strokeLinecap="round" />
        <text x={(bx + cx) / 2} y={by + 20} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e293b">底边 c = {c}</text>
        <circle cx={bx} cy={by} r={5} fill="#1e293b" />
        <circle cx={cx} cy={cy} r={5} fill="#1e293b" />

        {canForm ? (
          <g>
            <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="rgba(16, 185, 129, 0.16)" />
            <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#2563eb" strokeWidth={3.5} strokeLinecap="round" />
            <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#ea580c" strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={ax} cy={ay} r={6} fill="#16a34a" stroke="#ffffff" strokeWidth={2} />
            <text x={(bx + ax) / 2 - 14} y={(by + ay) / 2} fontSize={12.5} fontWeight={800} fill="#1d4ed8">a={a}</text>
            <text x={(cx + ax) / 2 + 12} y={(cy + ay) / 2} fontSize={12.5} fontWeight={800} fill="#c2410c">b={b}</text>
          </g>
        ) : (
          <g>
            {/* Show two segments flat / unable to meet */}
            <line x1={bx} y1={by - 14} x2={bx + a * scale} y2={by - 14} stroke="#2563eb" strokeWidth={4} strokeLinecap="round" />
            <text x={bx + (a * scale) / 2} y={by - 22} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">a = {a}</text>
            <line
              x1={cx}
              y1={by - 32}
              x2={Math.max(40, cx - b * scale)}
              y2={by - 32}
              stroke="#e11d48"
              strokeWidth={4}
              strokeLinecap="round"
            />
            <text x={cx - Math.min(200, (b * scale) / 2)} y={by - 40} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">b = {b}</text>
            <text x={330} y={108} textAnchor="middle" fontSize={16} fontWeight={900} fill="#e11d48">
              {b <= minB ? '✗ 太短了！a + b ≤ c，两根木棒够不着！' : '✗ 太长了！a + c ≤ b，拉直也盖不住 b！'}
            </text>
          </g>
        )}

        {/* Verdict bar */}
        <rect
          x={44}
          y={226}
          width={572}
          height={46}
          rx={10}
          fill={canForm ? '#dcfce7' : '#fff1f2'}
          stroke={canForm ? '#16a34a' : '#e11d48'}
        />
        <text x={330} y={248} textAnchor="middle" fontSize={14} fontWeight={900} fill={canForm ? '#15803d' : '#be123c'}>
          {canForm
            ? `✓ 可以围成三角形！因为 ${minB} < ${b} < ${maxB}（两短边之和 > 最长边）`
            : `✗ 不能围成三角形！第三边 b 必须严格满足：${minB} < b < ${maxB}`}
        </text>
        <text x={330} y={266} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#475569">
          注意：等于 3 或等于 13 时三点共线压扁成一条线段，也不能围成三角形！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[2, 3, 5, 8, 12, 13, 14].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setB(v)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: b === v ? (v > 3 && v < 13 ? '#16a34a' : '#e11d48') : '#cbd5e1',
              background: b === v ? (v > 3 && v < 13 ? '#16a34a' : '#e11d48') : '#ffffff',
              color: b === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            b = {v}
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          拖动 b = {b}
          <input type="range" min={2} max={14} step={0.5} value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
