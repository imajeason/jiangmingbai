'use client';

import React, { useState } from 'react';

type FocusItem = 'sideAB' | 'sideBC' | 'angleA' | 'angleC';

const ITEMS: Array<{ key: FocusItem; label: string; eqText: string; value: string }> = [
  { key: 'sideAB', label: '对应边 AB ↔ DE', eqText: 'AB = DE = 6 cm', value: '6 cm' },
  { key: 'sideBC', label: '对应边 BC ↔ EF', eqText: 'BC = EF = 8 cm', value: '8 cm' },
  { key: 'angleA', label: '对应角 ∠A ↔ ∠D', eqText: '∠A = ∠D = 55°', value: '55°' },
  { key: 'angleC', label: '对应角 ∠C ↔ ∠F', eqText: '∠C = ∠F = 45°（由内角和推得 ∠B=∠E=80°）', value: '45°' },
];

export default function CongruentPropsG8Lab() {
  const [focus, setFocus] = useState<FocusItem>('sideAB');
  const cur = ITEMS.find((x) => x.key === focus) || ITEMS[0];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          全等三角形的性质：已知 △ABC ≌ △DEF，对应边相等、对应角相等！
        </text>

        {/* Left triangle ABC */}
        <polygon points="150,64 76,196 256,196" fill="rgba(59,130,246,0.1)" stroke="#94a3b8" strokeWidth={2} />
        <line x1={150} y1={64} x2={76} y2={196} stroke={focus === 'sideAB' ? '#e11d48' : '#2563eb'} strokeWidth={focus === 'sideAB' ? 5 : 2.2} />
        <line x1={76} y1={196} x2={256} y2={196} stroke={focus === 'sideBC' ? '#e11d48' : '#2563eb'} strokeWidth={focus === 'sideBC' ? 5 : 2.2} />
        {focus === 'angleA' && <circle cx={150} cy={64} r={14} fill="rgba(225,29,72,0.25)" stroke="#e11d48" strokeWidth={2.5} />}
        {focus === 'angleC' && <circle cx={256} cy={196} r={14} fill="rgba(225,29,72,0.25)" stroke="#e11d48" strokeWidth={2.5} />}

        <text x={150} y={54} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A (55°)</text>
        <text x={66} y={210} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={262} y={210} fontSize={13} fontWeight={900} fill="#1d4ed8">C (45°)</text>
        <text x={96} y={130} fontSize={12} fontWeight={800} fill={focus === 'sideAB' ? '#be123c' : '#475569'}>6</text>
        <text x={166} y={212} textAnchor="middle" fontSize={12} fontWeight={800} fill={focus === 'sideBC' ? '#be123c' : '#475569'}>8</text>

        <text x={330} y={142} textAnchor="middle" fontSize={26} fontWeight={900} fill="#059669">≌</text>

        {/* Right triangle DEF */}
        <polygon points="480,64 406,196 586,196" fill="rgba(16,185,129,0.1)" stroke="#94a3b8" strokeWidth={2} />
        <line x1={480} y1={64} x2={406} y2={196} stroke={focus === 'sideAB' ? '#e11d48' : '#059669'} strokeWidth={focus === 'sideAB' ? 5 : 2.2} />
        <line x1={406} y1={196} x2={586} y2={196} stroke={focus === 'sideBC' ? '#e11d48' : '#059669'} strokeWidth={focus === 'sideBC' ? 5 : 2.2} />
        {focus === 'angleA' && <circle cx={480} cy={64} r={14} fill="rgba(225,29,72,0.25)" stroke="#e11d48" strokeWidth={2.5} />}
        {focus === 'angleC' && <circle cx={586} cy={196} r={14} fill="rgba(225,29,72,0.25)" stroke="#e11d48" strokeWidth={2.5} />}

        <text x={480} y={54} textAnchor="middle" fontSize={13} fontWeight={900} fill="#047857">D (?)</text>
        <text x={396} y={210} fontSize={13} fontWeight={900} fill="#047857">E</text>
        <text x={592} y={210} fontSize={13} fontWeight={900} fill="#047857">F (?)</text>
        <text x={426} y={130} fontSize={12} fontWeight={800} fill={focus === 'sideAB' ? '#be123c' : '#475569'}>
          {focus === 'sideAB' ? '= 6 ✓' : '?'}
        </text>
        <text x={496} y={212} textAnchor="middle" fontSize={12} fontWeight={800} fill={focus === 'sideBC' ? '#be123c' : '#475569'}>
          {focus === 'sideBC' ? '= 8 ✓' : '?'}
        </text>

        {/* Bottom conclusion */}
        <rect x={36} y={226} width={588} height={48} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={248} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">
          由 △ABC ≌ △DEF 直接推出：{cur.eqText}
        </text>
        <text x={330} y={267} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">
          延伸性质：全等三角形的周长相等、面积相等，对应边上的高、中线、角平分线也分别相等！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {ITEMS.map((it) => (
          <button
            key={it.key}
            type="button"
            onClick={() => setFocus(it.key)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: focus === it.key ? '#e11d48' : '#cbd5e1',
              background: focus === it.key ? '#e11d48' : '#ffffff',
              color: focus === it.key ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {it.label}
          </button>
        ))}
      </div>
    </div>
  );
}
