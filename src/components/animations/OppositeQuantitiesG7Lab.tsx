'use client';

import React, { useState } from 'react';

export default function OppositeQuantitiesG7Lab() {
  const [baseWeight, setBaseWeight] = useState<number>(250);
  const [tolerance, setTolerance] = useState<number>(5);
  const [actual, setActual] = useState<number>(247);

  const minOk = baseWeight - tolerance;
  const maxOk = baseWeight + tolerance;
  const diff = actual - baseWeight;
  const isOk = actual >= minOk && actual <= maxOk;

  const axisMin = baseWeight - 12;
  const axisMax = baseWeight + 12;
  const xOf = (v: number) => 40 + ((v - axisMin) / (axisMax - axisMin)) * 380;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>标准质量：{baseWeight} g</div>
          <input type="range" min={100} max={500} step={50} value={baseWeight} onChange={(e) => { const nb = Number(e.target.value); setBaseWeight(nb); setActual(nb - 3); }} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>允许误差：±{tolerance} g</div>
          <input type="range" min={2} max={10} value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>实测质量：{actual} g</div>
          <input type="range" min={axisMin} max={axisMax} value={actual} onChange={(e) => setActual(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 460 118" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <text x={230} y={18} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">
            包装标注：{baseWeight} ± {tolerance} g（合格区间 {minOk} g ~ {maxOk} g）
          </text>
          <line x1={30} y1={66} x2={430} y2={66} stroke="#94a3b8" strokeWidth={3} />
          {/* Qualified range */}
          <rect x={xOf(minOk)} y={54} width={xOf(maxOk) - xOf(minOk)} height={24} rx={6} fill="#bbf7d0" stroke="#059669" strokeWidth={2} />
          {/* Standard center tick */}
          <line x1={xOf(baseWeight)} y1={46} x2={xOf(baseWeight)} y2={86} stroke="#1d4ed8" strokeWidth={2} strokeDasharray="3 2" />
          <text x={xOf(baseWeight)} y={102} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1d4ed8">基准 {baseWeight}g (0)</text>
          <text x={xOf(minOk)} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill="#047857">{minOk}</text>
          <text x={xOf(maxOk)} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill="#047857">{maxOk}</text>
          {/* Actual measurement marker */}
          <circle cx={xOf(actual)} cy={66} r={8} fill={isOk ? '#059669' : '#dc2626'} stroke="#fff" strokeWidth={2} />
          <text x={xOf(actual)} y={36} textAnchor="middle" fontSize={12} fontWeight={800} fill={isOk ? '#065f46' : '#991b1b'}>
            实测 {actual}g ({diff > 0 ? `+${diff}` : diff})
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: isOk ? '#dcfce7' : '#fee2e2', color: isOk ? '#166534' : '#991b1b', fontSize: 13.5, fontWeight: 700 }}>
        偏差记作：{diff > 0 ? `+${diff}` : diff} g ｜ 质检结论：{isOk ? '✓ 在合格范围内（合格）' : '✗ 超出误差范围（不合格！）'}
      </div>
    </div>
  );
}
