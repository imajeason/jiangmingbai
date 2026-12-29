'use client';

import React, { useState } from 'react';

export default function RelativeFreqG7Lab() {
  // Class A: total 50, excellent = exA; Class B: total 40, excellent = 18 (freq = 0.45)
  const [exA, setExA] = useState<number>(20);

  const totalA = 50;
  const totalB = 40;
  const exB = 18;
  const freqA = exA / totalA;
  const freqB = exB / totalB;
  const otherFreqA = +(1 - freqA).toFixed(2);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          频率 = 频数 ÷ 总数：消除人数差异，公平比较两班优秀率！
        </text>

        {/* Class A Card */}
        <rect x={44} y={46} width={274} height={140} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.6} />
        <text x={181} y={72} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#1d4ed8">甲班（共 {totalA} 人）</text>
        <text x={181} y={100} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#334155">优秀频数 = {exA} 人</text>
        <text x={181} y={128} textAnchor="middle" fontSize={16} fontWeight={900} fill="#0284c7">
          频率 = {exA} ÷ {totalA} = {freqA.toFixed(2)}
        </text>
        <text x={181} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          非优秀频率 = {otherFreqA.toFixed(2)}
        </text>
        <text x={181} y={176} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">
          频率之和：{freqA.toFixed(2)} + {otherFreqA.toFixed(2)} = 1.00 ✓
        </text>

        {/* Class B Card */}
        <rect x={342} y={46} width={274} height={140} rx={12} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6} />
        <text x={479} y={72} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#b45309">乙班（共 {totalB} 人）</text>
        <text x={479} y={100} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#334155">优秀频数 = {exB} 人</text>
        <text x={479} y={128} textAnchor="middle" fontSize={16} fontWeight={900} fill="#d97706">
          频率 = {exB} ÷ {totalB} = {freqB.toFixed(2)}
        </text>
        <text x={479} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          非优秀频率 = 0.55
        </text>
        <text x={479} y={176} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">
          频率之和：0.45 + 0.55 = 1.00 ✓
        </text>

        {/* Comparison verdict */}
        <rect x={44} y={202} width={572} height={68} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={228} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#065f46">
          {freqA > freqB
            ? `甲班频率 (${freqA.toFixed(2)}) > 乙班 (${freqB.toFixed(2)}) ⇒ 甲班优秀比例更高！`
            : freqA < freqB
            ? `虽然甲班优秀人数(${exA})可能多于乙班(${exB})，但频率 ${freqA.toFixed(2)} < ${freqB.toFixed(2)} ⇒ 乙班优秀率更高！`
            : `两班频率均为 ${freqA.toFixed(2)}，优秀水平完全持平！`}
        </text>
        <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">
          三大知二求一公式：频率 = 频数 ÷ 总数  |  频数 = 总数 × 频率  |  总数 = 频数 ÷ 频率
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        {[15, 20, 22, 25, 30].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setExA(v)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: exA === v ? '#0284c7' : '#cbd5e1',
              background: exA === v ? '#0284c7' : '#ffffff',
              color: exA === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            甲班优秀 {v} 人
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          调甲班优秀人数 = {exA}
          <input type="range" min={10} max={35} step={1} value={exA} onChange={(e) => setExA(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
