'use client';

import React, { useState } from 'react';

const STEPS = [
  {
    title: '① 已知（翻译条件）',
    lines: ['如图，直线 AB ∥ CD，直线 EF 分别交 AB、CD 于点 E、F，且 ∠1 = 60°。'],
    basis: '把文字题干精准翻译成几何字母与符号，画图标清已知角。',
  },
  {
    title: '② 求证（锁定目标）',
    lines: ['求证：∠2 = 120°（其中 ∠2 与 ∠1 的同位角 ∠3 互为邻补角）。'],
    basis: '明确最终要写出的结论，切忌证明写了一半忘了目标！',
  },
  {
    title: '③ 证明第一步（∵ → ∴）',
    lines: ['∵ AB ∥ CD （已知）', '∴ ∠3 = ∠1 = 60° （两直线平行，同位角相等）'],
    basis: '每一步推理必须由“∵(因为)”引出“∴(所以)”，括号注明定理依据！',
  },
  {
    title: '④ 证明第二步（收官）',
    lines: ['∵ ∠2 + ∠3 = 180° （邻补角定义）', '∴ ∠2 = 180° - 60° = 120° （等式性质）'],
    basis: '环环相扣、言必有据，绝不能写“由图看出来 ∠2 = 120°”！',
  },
];

export default function GeometricProofFormatG8Lab() {
  const [step, setStep] = useState<number>(0);
  const cur = STEPS[step];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          几何证明规范三段式：已知 → 求证 → 证明（步步有“∵ ∴”与依据）
        </text>

        {/* Left diagram: parallel lines AB || CD with transversal EF */}
        <rect x={36} y={44} width={236} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <line x1={54} y1={100} x2={254} y2={100} stroke="#2563eb" strokeWidth={2.5} />
        <line x1={54} y1={174} x2={254} y2={174} stroke="#2563eb" strokeWidth={2.5} />
        <line x1={188} y1={58} x2={116} y2={212} stroke="#1e293b" strokeWidth={2.5} />

        <text x={60} y={94} fontSize={12} fontWeight={800} fill="#1d4ed8">A</text>
        <text x={242} y={94} fontSize={12} fontWeight={800} fill="#1d4ed8">B</text>
        <text x={60} y={168} fontSize={12} fontWeight={800} fill="#1d4ed8">C</text>
        <text x={242} y={168} fontSize={12} fontWeight={800} fill="#1d4ed8">D</text>

        <text x={182} y={94} fontSize={12} fontWeight={900} fill="#e11d48">∠1=60°</text>
        <text x={148} y={168} fontSize={12} fontWeight={900} fill={step >= 2 ? '#059669' : '#94a3b8'}>∠3</text>
        <text x={102} y={168} fontSize={12} fontWeight={900} fill={step >= 3 ? '#7c3aed' : '#94a3b8'}>∠2</text>

        {/* Right proof template */}
        <rect x={288} y={44} width={336} height={180} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={2} />
        <text x={306} y={72} fontSize={14.5} fontWeight={900} fill="#0369a1">{cur.title}</text>
        {cur.lines.map((line, i) => (
          <text key={i} x={306} y={108 + i * 32} fontSize={13} fontWeight={800} fill="#1e293b">{line}</text>
        ))}
        <rect x={304} y={166} width={304} height={44} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={456} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#065f46">{cur.basis}</text>

        <rect x={36} y={238} width={588} height={34} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={330} y={260} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#be123c">
          证明大忌：严禁出现“由图可知”“量得”——图形只是辅助，逻辑依据才是通行证！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {STEPS.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setStep(idx)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: step === idx ? '#0284c7' : '#cbd5e1',
              background: step === idx ? '#0284c7' : '#ffffff',
              color: step === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
