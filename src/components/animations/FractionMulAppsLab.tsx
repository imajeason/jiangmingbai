'use client';

import React, { useState } from 'react';

type Mode = 'part' | 'more' | 'less';

const MODE_LABELS: Record<Mode, string> = {
  part: '求一个数的几分之几',
  more: '比单位“1”多几分之几',
  less: '比单位“1”少几分之几',
};

export default function FractionMulAppsLab() {
  const [mode, setMode] = useState<Mode>('part');
  const [base, setBase] = useState<number>(120);
  const [num, setNum] = useState<number>(1);
  const [den, setDen] = useState<number>(4);

  const fracVal = num / den;
  const partVal = Math.round(base * fracVal * 100) / 100;
  const result = mode === 'part' ? partVal : mode === 'more' ? Math.round(base * (1 + fracVal) * 100) / 100 : Math.round(base * (1 - fracVal) * 100) / 100;

  const barMax = mode === 'more' ? 1 + fracVal : 1;
  const unitW = 360 / barMax;
  const targetW = mode === 'part' ? unitW * fracVal : mode === 'more' ? unitW * (1 + fracVal) : unitW * (1 - fracVal);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {(Object.keys(MODE_LABELS) as Mode[]).map((k) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: mode === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === k ? '#2563eb' : '#f8fafc',
              color: mode === k ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {MODE_LABELS[k]}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>单位“1”总量：{base}</div>
          <input type="range" min={24} max={240} step={12} value={base} onChange={(e) => setBase(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>分率分子：{num}</div>
          <input type="range" min={1} max={Math.max(1, den - 1)} value={Math.min(num, den - 1)} onChange={(e) => setNum(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>分率分母：{den}</div>
          <input
            type="range"
            min={2}
            max={8}
            value={den}
            onChange={(e) => {
              const nd = Number(e.target.value);
              setDen(nd);
              if (num >= nd) setNum(nd - 1);
            }}
            style={{ width: '100%' }}
          />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 480 140" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Unit 1 bar */}
          <text x={20} y={28} fontSize={12.5} fontWeight={700} fill="#1e3a8a">单位“1”：{base}</text>
          <rect x={20} y={36} width={unitW} height={28} rx={6} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={1.5} />
          {Array.from({ length: den - 1 }).map((_, i) => (
            <line
              key={i}
              x1={20 + ((i + 1) / den) * unitW}
              y1={36}
              x2={20 + ((i + 1) / den) * unitW}
              y2={64}
              stroke="#1d4ed8"
              strokeWidth={1}
              strokeDasharray="3 2"
            />
          ))}

          {/* Target bar */}
          <text x={20} y={90} fontSize={12.5} fontWeight={700} fill="#065f46">
            {mode === 'part' ? `占单位“1”的 ${num}/${den}` : mode === 'more' ? `比单位“1”多 ${num}/${den}（共 1 + ${num}/${den}）` : `比单位“1”少 ${num}/${den}（剩 1 - ${num}/${den}）`}
          </text>
          <rect x={20} y={98} width={targetW} height={28} rx={6} fill="#34d399" stroke="#047857" strokeWidth={1.5} />
          {mode === 'more' && (
            <rect x={20 + unitW} y={98} width={unitW * fracVal} height={28} rx={6} fill="#fbbf24" stroke="#b45309" strokeWidth={1.5} />
          )}
          <text x={20 + targetW + 8} y={117} fontSize={13} fontWeight={800} fill="#0f172a">
            {result}
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>列式计算：</strong>
        {mode === 'part' && `${base} × ${num}/${den} = ${result}`}
        {mode === 'more' && `${base} × (1 + ${num}/${den}) = ${base} + ${partVal} = ${result}`}
        {mode === 'less' && `${base} × (1 - ${num}/${den}) = ${base} - ${partVal} = ${result}`}
      </div>
    </div>
  );
}
