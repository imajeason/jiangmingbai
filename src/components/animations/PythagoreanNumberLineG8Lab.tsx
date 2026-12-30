'use client';

import React, { useState } from 'react';

const TARGETS = [
  { n: 2, a: 1, b: 1, label: '√2 = √(1² + 1²)' },
  { n: 5, a: 2, b: 1, label: '√5 = √(2² + 1²)' },
  { n: 10, a: 3, b: 1, label: '√10 = √(3² + 1²)' },
  { n: 13, a: 3, b: 2, label: '√13 = √(3² + 2²)' },
];

export default function PythagoreanNumberLineG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const [neg, setNeg] = useState<boolean>(false);

  const t = TARGETS[idx];
  const rVal = Math.sqrt(t.n);
  const signedVal = neg ? -rVal : rVal;

  // Number line centered at x=330 (origin 0), y=184, scale 62px/unit
  const ox = 330;
  const oy = 186;
  const sc = 62;
  const ax = ox + (neg ? -t.a : t.a) * sc;
  const ay = oy;
  const bx = ax;
  const by = oy - t.b * sc;
  const px = ox + signedVal * sc;
  const rPx = rVal * sc;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          在数轴上精准画出 {neg ? `-√${t.n}` : `√${t.n}`}：构造直角边 ({t.a}, {t.b}) + 圆规画弧落点！
        </text>

        {/* Number line */}
        <line x1={48} y1={oy} x2={612} y2={oy} stroke="#334155" strokeWidth={2.5} />
        <polygon points="610,181 620,186 610,191" fill="#334155" />
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => (
          <g key={v}>
            <line x1={ox + v * sc} y1={oy - 6} x2={ox + v * sc} y2={oy + 6} stroke="#475569" strokeWidth={v === 0 ? 2.4 : 1.5} />
            <text x={ox + v * sc} y={oy + 22} textAnchor="middle" fontSize={12} fontWeight={v === 0 ? 900 : 600} fill="#475569">{v}</text>
          </g>
        ))}

        {/* Right triangle OAB */}
        <polygon points={`${ox},${oy} ${ax},${ay} ${bx},${by}`} fill="rgba(59,130,246,0.18)" stroke="#2563eb" strokeWidth={2.5} />
        <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#e11d48" strokeWidth={3} />

        {/* Compass arc from B down to number line at P */}
        <path
          d={`M ${bx} ${by} A ${rPx} ${rPx} 0 0 ${neg ? 0 : 1} ${px} ${oy}`}
          fill="none"
          stroke="#e11d48"
          strokeWidth={2.4}
          strokeDasharray="6 4"
        />

        <circle cx={ox} cy={oy} r={5} fill="#1e293b" />
        <circle cx={px} cy={oy} r={7.5} fill="#e11d48" stroke="#ffffff" strokeWidth={2} />
        <text x={px} y={oy - 14} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#be123c">
          {neg ? `-√${t.n}` : `√${t.n}`} ≈ {signedVal.toFixed(2)}
        </text>
        <text x={(ox + ax) / 2} y={oy - 6} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">底={t.a}</text>
        <text x={ax + (neg ? -16 : 16)} y={(ay + by) / 2} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">高={t.b}</text>

        <rect x={44} y={224} width={572} height={48} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={246} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#065f46">
          作图步骤：① 拆平方和 {t.n} = {t.a}² + {t.b}² ② 作直角边 {t.a}、{t.b} 得斜边 √{t.n} ③ 以原点为圆心画弧交数轴！
        </text>
        <text x={330} y={264} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">
          规律：向正半轴画弧得 +√{t.n}，向负半轴画弧得 -√{t.n}！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {TARGETS.map((item, i) => (
          <button
            key={item.n}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? '#0284c7' : '#cbd5e1',
              background: idx === i ? '#0284c7' : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setNeg((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #e11d48',
            background: neg ? '#e11d48' : '#ffffff',
            color: neg ? '#ffffff' : '#be123c',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {neg ? '切换正半轴 +√n' : '画负半轴 -√n'}
        </button>
      </div>
    </div>
  );
}
