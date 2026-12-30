'use client';

import React, { useState } from 'react';

const STEPS = [
  { title: '0. 原不规则地块', note: '已知四边形 ABCD：AB=3，BC=4，∠B=90°，CD=12，AD=13，求地块总面积！' },
  { title: '1. 连对角线 AC', note: '在 Rt△ABC 中用勾股定理：AC = √(3² + 4²) = 5（搭起两块三角形的桥梁！）' },
  { title: '2. 逆定理证直角', note: '在 △ACD 中：AC² + CD² = 5² + 12² = 169 = 13² = AD² ⇒ ∠ACD = 90°！' },
  { title: '3. 两面积相加', note: 'S = S△ABC + S△ACD = ½×3×4 + ½×5×12 = 6 + 30 = 36（完美收官！）' },
];

export default function PythagoreanConverseAppsG8Lab() {
  const [step, setStep] = useState<number>(3);

  // Quad coordinates: B(88, 198), A(88, 126), C(184, 198), D(286, 62)
  const A = [88, 126];
  const B = [88, 198];
  const C = [184, 198];
  const D = [292, 68];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          勾股定理 + 逆定理联手破局：连对角线拆解不规则四边形面积！
        </text>

        {/* Left diagram */}
        <rect x={36} y={44} width={290} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {/* Sub-triangle ABC */}
        <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="rgba(59,130,246,0.18)" stroke="#2563eb" strokeWidth={2.2} />
        {/* Sub-triangle ACD */}
        <polygon points={`${A[0]},${A[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill={step >= 2 ? 'rgba(16,185,129,0.2)' : 'rgba(148,163,184,0.1)'} stroke={step >= 2 ? '#059669' : '#64748b'} strokeWidth={2.2} />

        {/* Diagonal AC */}
        {step >= 1 && (
          <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke="#e11d48" strokeWidth={3} strokeDasharray="5 3" />
        )}
        <rect x={B[0]} y={B[1] - 12} width={12} height={12} fill="none" stroke="#2563eb" strokeWidth={1.6} />

        <text x={A[0] - 12} y={A[1]} fontSize={13} fontWeight={900} fill="#1e293b">A</text>
        <text x={B[0] - 12} y={B[1] + 10} fontSize={13} fontWeight={900} fill="#2563eb">B(90°)</text>
        <text x={C[0] + 6} y={C[1] + 12} fontSize={13} fontWeight={900} fill={step >= 2 ? '#059669' : '#1e293b'}>C{step >= 2 ? '(90°!)' : ''}</text>
        <text x={D[0] + 8} y={D[1]} fontSize={13} fontWeight={900} fill="#1e293b">D</text>

        <text x={72} y={166} fontSize={12} fontWeight={800} fill="#1d4ed8">3</text>
        <text x={136} y={214} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">4</text>
        {step >= 1 && <text x={144} y={156} fontSize={12.5} fontWeight={900} fill="#be123c">AC=5</text>}
        <text x={252} y={144} fontSize={12} fontWeight={800} fill="#047857">12</text>
        <text x={182} y={88} fontSize={12} fontWeight={800} fill="#334155">13</text>

        {/* Right step box */}
        <rect x={342} y={44} width={284} height={180} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={1.8} />
        <text x={484} y={74} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#0369a1">{STEPS[step].title}</text>
        <text x={360} y={108} fontSize={12.5} fontWeight={700} fill="#1d4ed8">① 正用勾股：AC = √(3²+4²) = 5</text>
        <text x={360} y={138} fontSize={12.5} fontWeight={700} fill={step >= 2 ? '#047857' : '#94a3b8'}>② 逆用勾股：5²+12² = 13² ⇒ Rt△ACD</text>
        <text x={360} y={168} fontSize={12.5} fontWeight={800} fill={step >= 3 ? '#be123c' : '#94a3b8'}>③ 面积和：6 + 30 = 36</text>
        <text x={484} y={206} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#64748b">
          先“正用”求桥，再“逆用”判垂直！
        </text>

        <rect x={36} y={236} width={588} height={36} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={259} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">{STEPS[step].note}</text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setStep(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: step === i ? '#0284c7' : '#cbd5e1',
              background: step === i ? '#0284c7' : '#ffffff',
              color: step === i ? '#ffffff' : '#334155',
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
