'use client';

import React, { useState } from 'react';

const PRESETS = [2, 5, 7, 10, 15, 20, 30, 42];

export default function SqrtEstimationG7Lab() {
  const [n, setN] = useState<number>(7);

  const val = Math.sqrt(n);
  const k = Math.floor(val);
  const isPerfect = k * k === n;
  const lowSq = k * k;
  const highSq = (k + 1) * (k + 1);
  const tenthLow = Math.floor(val * 10) / 10;
  const tenthHigh = Math.min(k + 1, +(tenthLow + 0.1).toFixed(1));

  // Zoomed number line [k, k+1] -> [80, 580]
  const mapZoom = (v: number) => 80 + (v - k) * 500;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={32} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          夹逼法估算 √{n}：先定整数区间，再逐位放大逼近
        </text>

        {/* Step 1: Perfect square bracket */}
        <rect x={44} y={50} width={572} height={54} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={73} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e40af">
          {isPerfect
            ? `${n} 恰好是完全平方数：${k}² = ${n}`
            : `第一步（夹出整数）：因为 ${lowSq} < ${n} < ${highSq}，即 ${k}² < ${n} < ${k + 1}²`}
        </text>
        <text x={330} y={95} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0284c7">
          {isPerfect ? `所以 √${n} = ${k}（精确整数）` : `所以 ${k} < √${n} < ${k + 1}  ⇒  整数部分 = ${k}，小数部分 = √${n} - ${k}`}
        </text>

        {/* Step 2: Zoomed [k, k+1] interval */}
        <text x={330} y={132} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569">
          第二步（放大区间 [{k}, {k + 1}]，每格 0.1）：
        </text>

        {/* Highlight active 0.1 bracket */}
        {!isPerfect && (
          <rect
            x={mapZoom(tenthLow)}
            y={152}
            width={Math.max(4, mapZoom(tenthHigh) - mapZoom(tenthLow))}
            height={34}
            rx={6}
            fill="rgba(16, 185, 129, 0.22)"
            stroke="#10b981"
            strokeWidth={1.5}
          />
        )}

        <line x1={65} y1={170} x2={595} y2={170} stroke="#334155" strokeWidth={2.5} />
        {Array.from({ length: 11 }, (_, idx) => {
          const v = +(k + idx * 0.1).toFixed(1);
          const x = mapZoom(v);
          const major = idx === 0 || idx === 10 || idx === 5;
          return (
            <g key={idx}>
              <line x1={x} y1={major ? 160 : 164} x2={x} y2={major ? 180 : 176} stroke="#475569" strokeWidth={major ? 2 : 1.2} />
              <text x={x} y={196} textAnchor="middle" fontSize={major ? 12 : 10} fontWeight={major ? 700 : 500} fill="#475569">
                {idx === 0 || idx === 10 ? v.toFixed(0) : v.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Exact √n marker */}
        <circle cx={mapZoom(val)} cy={170} r={8} fill="#e11d48" stroke="#ffffff" strokeWidth={2} />
        <text x={mapZoom(val)} y={148} textAnchor="middle" fontSize={13} fontWeight={800} fill="#be123c">
          √{n} ≈ {val.toFixed(3)}
        </text>

        {/* Bottom verification bar */}
        <rect x={44} y={218} width={572} height={44} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={245} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46">
          {isPerfect
            ? `√${n} = ${k}，小数部分为 0`
            : `验算十分位：${tenthLow.toFixed(1)}² = ${(tenthLow * tenthLow).toFixed(2)} < ${n} < ${tenthHigh.toFixed(1)}² = ${(tenthHigh * tenthHigh).toFixed(2)}，故 √${n} ≈ ${val.toFixed(2)}`}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {PRESETS.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setN(v)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: n === v ? '#0284c7' : '#cbd5e1',
              background: n === v ? '#0284c7' : '#ffffff',
              color: n === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            √{v}
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          自由选数 n = {n}
          <input type="range" min={2} max={50} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
