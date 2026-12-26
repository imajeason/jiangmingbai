'use client';

import React, { useState } from 'react';

type Tab = 'sqrt2' | 'pi' | 'classify';

const SAMPLES = [
  { text: '-3', kind: '有理数（整数）', rational: true },
  { text: '2/7', kind: '有理数（分数/无限循环）', rational: true },
  { text: '√4 (=2)', kind: '有理数（开方开得尽！）', rational: true },
  { text: '√2', kind: '无理数（开方开不尽）', rational: false },
  { text: 'π', kind: '无理数（无限不循环）', rational: false },
  { text: '0.1010010001…', kind: '无理数（构造型不循环）', rational: false },
];

export default function RealNumbersLineG7Lab() {
  const [tab, setTab] = useState<Tab>('sqrt2');
  const [angleDeg, setAngleDeg] = useState<number>(45); // 45 -> 0 swings diagonal onto number line
  const [rollPct, setRollPct] = useState<number>(100); // 0..100 rolls unit-diameter circle to pi
  const [picked, setPicked] = useState<number>(2);

  // Number line for sqrt(2): [0, 2.5] -> [120, 560], unit = 176px
  const u1 = 150;
  const ox1 = 150;
  const oy1 = 215;
  const rad = (angleDeg * Math.PI) / 180;
  const diagLen = Math.SQRT2 * u1;
  const tipX = ox1 + Math.cos(rad) * diagLen;
  const tipY = oy1 - Math.sin(rad) * diagLen;

  // Number line for pi: [0, 4] -> [90, 570], unit = 120px
  const u2 = 120;
  const ox2 = 90;
  const oy2 = 215;
  const rPi = u2 / 2; // diameter = 1 unit -> circumference = pi units!
  const rollDist = (rollPct / 100) * Math.PI * u2;
  const wheelCx = ox2 + rollDist;
  const wheelCy = oy2 - rPi;
  const wheelTheta = Math.PI / 2 + (rollPct / 100) * 2 * Math.PI;
  const markX = wheelCx + rPi * Math.cos(wheelTheta);
  const markY = wheelCy + rPi * Math.sin(wheelTheta);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 275" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        {tab === 'sqrt2' && (
          <g>
            <text x={330} y={32} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              在数轴上精准画出无理数 √2（边长 1 的正方形对角线落轴）
            </text>

            {/* Number line */}
            <line x1={60} y1={oy1} x2={600} y2={oy1} stroke="#334155" strokeWidth={2} />
            <polygon points="604,215 595,210 595,220" fill="#334155" />
            {[0, 1, 2].map((t) => (
              <g key={t}>
                <line x1={ox1 + t * u1} y1={oy1 - 6} x2={ox1 + t * u1} y2={oy1 + 6} stroke="#475569" strokeWidth={2} />
                <text x={ox1 + t * u1} y={oy1 + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">
                  {t}
                </text>
              </g>
            ))}

            {/* Unit square */}
            <rect x={ox1} y={oy1 - u1} width={u1} height={u1} fill="rgba(14, 165, 233, 0.14)" stroke="#0284c7" strokeWidth={2} />
            <text x={ox1 + u1 / 2} y={oy1 - u1 - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0369a1">
              边长 = 1，面积 = 1
            </text>

            {/* Compass arc from 45deg to 0deg */}
            <path
              d={`M ${ox1 + u1} ${oy1 - u1} A ${diagLen} ${diagLen} 0 0 1 ${ox1 + diagLen} ${oy1}`}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="6 4"
            />

            {/* Swinging diagonal radius */}
            <line x1={ox1} y1={oy1} x2={tipX} y2={tipY} stroke="#e11d48" strokeWidth={3} />
            <circle cx={tipX} cy={tipY} r={6} fill="#e11d48" stroke="#ffffff" strokeWidth={2} />

            {/* Target sqrt(2) mark */}
            <circle cx={ox1 + diagLen} cy={oy1} r={7} fill="#059669" stroke="#ffffff" strokeWidth={2} />
            <text x={ox1 + diagLen} y={oy1 + 42} textAnchor="middle" fontSize={13} fontWeight={800} fill="#059669">
              √2 ≈ 1.414
            </text>
            <text x={ox1 + diagLen + 55} y={132} fontSize={12} fontWeight={700} fill="#b45309">
              以原点为圆心、对角线 √2 为半径画弧
            </text>
          </g>
        )}

        {tab === 'pi' && (
          <g>
            <text x={330} y={32} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              在数轴上画出 π（直径为 1 的圆滚动一整圈，轨迹长 = π）
            </text>

            <line x1={50} y1={oy2} x2={610} y2={oy2} stroke="#334155" strokeWidth={2} />
            <polygon points="614,215 605,210 605,220" fill="#334155" />
            {[0, 1, 2, 3, 4].map((t) => (
              <g key={t}>
                <line x1={ox2 + t * u2} y1={oy2 - 6} x2={ox2 + t * u2} y2={oy2 + 6} stroke="#475569" strokeWidth={2} />
                <text x={ox2 + t * u2} y={oy2 + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">
                  {t}
                </text>
              </g>
            ))}

            {/* Highlighted rolled track */}
            <line x1={ox2} y1={oy2} x2={wheelCx} y2={oy2} stroke="#0284c7" strokeWidth={5} />

            {/* Rolling unit-diameter circle */}
            <circle cx={wheelCx} cy={wheelCy} r={rPi} fill="rgba(56, 189, 248, 0.16)" stroke="#0284c7" strokeWidth={2.5} />
            <line x1={wheelCx} y1={wheelCy} x2={markX} y2={markY} stroke="#e11d48" strokeWidth={2.5} />
            <circle cx={markX} cy={markY} r={5.5} fill="#e11d48" stroke="#ffffff" strokeWidth={1.5} />
            <text x={wheelCx} y={wheelCy - rPi - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0369a1">
              直径 d = 1（滚过 {((rollPct / 100) * Math.PI).toFixed(2)}）
            </text>

            {/* Target pi mark */}
            <circle cx={ox2 + Math.PI * u2} cy={oy2} r={7} fill="#059669" stroke="#ffffff" strokeWidth={2} />
            <text x={ox2 + Math.PI * u2} y={oy2 + 44} textAnchor="middle" fontSize={13} fontWeight={800} fill="#059669">
              π ≈ 3.14159…
            </text>
          </g>
        )}

        {tab === 'classify' && (
          <g>
            <text x={330} y={32} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              实数分类速判：有理数 vs 无理数（实数与数轴上的点一一对应）
            </text>

            {/* Two buckets */}
            <rect x={36} y={54} width={275} height={140} rx={12} fill="#eff6ff" stroke="#3b82f6" strokeWidth={2} />
            <text x={173} y={82} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1d4ed8">
              有理数（整数 + 分数）
            </text>
            <text x={173} y={108} textAnchor="middle" fontSize={12} fill="#334155">
              有限小数 或 无限循环小数
            </text>
            <text x={173} y={138} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e40af">
              例：-3，0，2/7，0.333…，√4
            </text>
            <text x={173} y={168} textAnchor="middle" fontSize={12} fill="#64748b">
              提示：带根号的不一定是无理数！
            </text>

            <rect x={349} y={54} width={275} height={140} rx={12} fill="#fff1f2" stroke="#f43f5e" strokeWidth={2} />
            <text x={486} y={82} textAnchor="middle" fontSize={15} fontWeight={800} fill="#be123c">
              无理数（无限不循环小数）
            </text>
            <text x={486} y={108} textAnchor="middle" fontSize={12} fill="#334155">
              三大常见家族：开不尽的根、含 π、构造小数
            </text>
            <text x={486} y={138} textAnchor="middle" fontSize={13} fontWeight={700} fill="#9f1239">
              例：√2，∛5，π/2，0.1010010001…
            </text>
            <text x={486} y={168} textAnchor="middle" fontSize={12} fill="#64748b">
              同样能在数轴上找到唯一对应点！
            </text>

            {/* Selected sample verdict */}
            <rect
              x={80}
              y={212}
              width={500}
              height={44}
              rx={10}
              fill={SAMPLES[picked].rational ? '#dbeafe' : '#ffe4e6'}
              stroke={SAMPLES[picked].rational ? '#60a5fa' : '#fb7185'}
            />
            <text
              x={330}
              y={239}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
              fill={SAMPLES[picked].rational ? '#1d4ed8' : '#be123c'}
            >
              当前选中：{SAMPLES[picked].text}  →  {SAMPLES[picked].kind}
            </text>
          </g>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[
          { k: 'sqrt2' as Tab, label: '画 √2 上数轴' },
          { k: 'pi' as Tab, label: '滚圆画 π 上数轴' },
          { k: 'classify' as Tab, label: '有理数 / 无理数辨析' },
        ].map((t) => (
          <button
            key={t.k}
            type="button"
            onClick={() => setTab(t.k)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: tab === t.k ? '#0284c7' : '#cbd5e1',
              background: tab === t.k ? '#0284c7' : '#ffffff',
              color: tab === t.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {t.label}
          </button>
        ))}

        {tab === 'sqrt2' && (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
            圆规落弧角度：{angleDeg}°
            <input type="range" min={0} max={45} step={1} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} />
          </label>
        )}

        {tab === 'pi' && (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
            滚动进度：{rollPct}%
            <input type="range" min={0} max={100} step={1} value={rollPct} onChange={(e) => setRollPct(Number(e.target.value))} />
          </label>
        )}

        {tab === 'classify' && (
          <div style={{ marginLeft: 'auto', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {SAMPLES.map((s, idx) => (
              <button
                key={s.text}
                type="button"
                onClick={() => setPicked(idx)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  border: '1px solid',
                  borderColor: picked === idx ? '#0f172a' : '#cbd5e1',
                  background: picked === idx ? '#0f172a' : '#ffffff',
                  color: picked === idx ? '#ffffff' : '#334155',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {s.text}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
