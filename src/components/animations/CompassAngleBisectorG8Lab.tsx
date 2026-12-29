'use client';

import React, { useState } from 'react';

const STEPS = [
  { title: '0. 准备已知角', desc: '给定任意角 ∠AOB，只使用无刻度直尺和圆规，作出它的角平分线 OC。' },
  { title: '1. 截等长 OM=ON', desc: '以顶点 O 为圆心、适当长为半径画弧，交 OA 于 M，交 OB 于 N（得 OM = ON）。' },
  { title: '2. 两弧相交于 C', desc: '分别以 M、N 为圆心、大于 ½MN 的同半径画弧，两弧在角内部交于点 C（得 CM = CN）。' },
  { title: '3. 连射线 OC（SSS）', desc: '过 O、C 画射线 OC 即为角平分线！依据：OM=ON、CM=CN、OC=OC ⇒ △OMC ≌ △ONC (SSS)！' },
];

export default function CompassAngleBisectorG8Lab() {
  const [step, setStep] = useState<number>(3);

  // Vertex O(84, 186), ray OB horizontal right to (320, 186), ray OA up-right 60 deg to (202, -18 -> clip at 200px: (184, 52))
  const ox = 84;
  const oy = 190;
  const angA = (-56 * Math.PI) / 180;
  const r1 = 100;
  const mx = ox + r1 * Math.cos(angA); // ~140
  const my = oy + r1 * Math.sin(angA); // ~107
  const nx = ox + r1; // 184
  const ny = oy; // 190

  // Bisector angle = -28 deg, C at distance 175
  const angC = (-28 * Math.PI) / 180;
  const cx = ox + 178 * Math.cos(angC); // ~241
  const cy = oy + 178 * Math.sin(angC); // ~106

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          尺规作角平分线：三步画弧，幕后证明依据是“边边边（SSS）”！
        </text>

        {/* Left drawing board */}
        <rect x={36} y={44} width={294} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {/* Rays OA and OB */}
        <line x1={ox} y1={oy} x2={ox + 210 * Math.cos(angA)} y2={oy + 210 * Math.sin(angA)} stroke="#1e293b" strokeWidth={2.5} />
        <line x1={ox} y1={oy} x2={306} y2={oy} stroke="#1e293b" strokeWidth={2.5} />
        <text x={ox - 12} y={oy + 8} fontSize={13} fontWeight={900} fill="#1e293b">O</text>
        <text x={ox + 204 * Math.cos(angA) - 14} y={oy + 204 * Math.sin(angA) + 12} fontSize={13} fontWeight={900} fill="#1e293b">A</text>
        <text x={312} y={oy + 4} fontSize={13} fontWeight={900} fill="#1e293b">B</text>

        {/* Step 1: Arc centered at O */}
        {step >= 1 && (
          <g>
            <path d={`M ${nx} ${ny} A ${r1} ${r1} 0 0 0 ${mx} ${my}`} fill="none" stroke="#2563eb" strokeWidth={2} strokeDasharray="5 3" />
            <circle cx={mx} cy={my} r={4.5} fill="#2563eb" />
            <circle cx={nx} cy={ny} r={4.5} fill="#2563eb" />
            <text x={mx - 14} y={my - 4} fontSize={12} fontWeight={800} fill="#1d4ed8">M</text>
            <text x={nx} y={ny + 16} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">N</text>
          </g>
        )}

        {/* Step 2: Two arcs from M and N meeting at C */}
        {step >= 2 && (
          <g>
            <path d={`M ${cx - 12} ${cy - 22} A 102 102 0 0 1 ${cx + 6} ${cy + 26}`} fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 3" />
            <path d={`M ${cx - 22} ${cy + 10} A 102 102 0 0 1 ${cx + 22} ${cy - 12}`} fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 3" />
            <circle cx={cx} cy={cy} r={5.5} fill="#e11d48" />
            <text x={cx + 10} y={cy - 6} fontSize={13} fontWeight={900} fill="#be123c">C</text>
          </g>
        )}

        {/* Step 3: Ray OC + SSS dashed segments CM, CN */}
        {step >= 3 && (
          <g>
            <line x1={ox} y1={oy} x2={ox + 230 * Math.cos(angC)} y2={oy + 230 * Math.sin(angC)} stroke="#e11d48" strokeWidth={3} />
            <line x1={mx} y1={my} x2={cx} y2={cy} stroke="#10b981" strokeWidth={1.6} strokeDasharray="4 3" />
            <line x1={nx} y1={ny} x2={cx} y2={cy} stroke="#10b981" strokeWidth={1.6} strokeDasharray="4 3" />
          </g>
        )}

        {/* Right step explanation */}
        <rect x={346} y={44} width={278} height={180} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={1.8} />
        <text x={364} y={74} fontSize={14.5} fontWeight={900} fill="#0369a1">{STEPS[step].title}</text>
        <text x={364} y={108} fontSize={12.5} fontWeight={700} fill="#334155">
          {step === 0 && '准备圆规与无刻度直尺'}
          {step === 1 && '同半径截出 OM = ON'}
          {step === 2 && '半径必须 > ½MN，否则两弧不相交！'}
          {step === 3 && '△OMC ≌ △ONC（SSS）'}
        </text>
        <text x={364} y={136} fontSize={12.5} fontWeight={700} fill="#047857">
          {step === 3 ? '⇒ ∠MOC = ∠NOC（对应角相等）' : '点击下方步骤按钮查看下一步作图'}
        </text>
        <rect x={362} y={158} width={246} height={50} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={485} y={180} textAnchor="middle" fontSize={12} fontWeight={800} fill="#854d0e">考场规范：保留圆弧作图痕迹，</text>
        <text x={485} y={198} textAnchor="middle" fontSize={12} fontWeight={800} fill="#854d0e">最后写“射线 OC 即为所求”！</text>

        <rect x={36} y={236} width={588} height={36} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={259} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">{STEPS[step].desc}</text>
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
