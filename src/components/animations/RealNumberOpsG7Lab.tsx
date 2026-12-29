'use client';

import React, { useState } from 'react';

type Mode = 'abs' | 'combine';

interface AbsPreset {
  id: string;
  label: string;
  leftExpr: string;
  rightExpr: string;
  leftVal: number;
  rightVal: number;
  resultExpr: string;
}

const ABS_PRESETS: AbsPreset[] = [
  { id: 'sqrt2-2', label: '|√2 - 2|', leftExpr: '√2', rightExpr: '2', leftVal: Math.SQRT2, rightVal: 2, resultExpr: '2 - √2' },
  { id: 'sqrt5-2', label: '|√5 - 2|', leftExpr: '√5', rightExpr: '2', leftVal: Math.sqrt(5), rightVal: 2, resultExpr: '√5 - 2' },
  { id: 'pi-314', label: '|π - 3.14|', leftExpr: 'π', rightExpr: '3.14', leftVal: Math.PI, rightVal: 3.14, resultExpr: 'π - 3.14' },
  { id: '3-sqrt10', label: '|3 - √10|', leftExpr: '3', rightExpr: '√10', leftVal: 3, rightVal: Math.sqrt(10), resultExpr: '√10 - 3' },
  { id: 'sqrt7-3', label: '|√7 - 3|', leftExpr: '√7', rightExpr: '3', leftVal: Math.sqrt(7), rightVal: 3, resultExpr: '3 - √7' },
];

export default function RealNumberOpsG7Lab() {
  const [mode, setMode] = useState<Mode>('abs');
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(2);
  const [radicand, setRadicand] = useState<number>(3);

  const p = ABS_PRESETS[presetIdx];
  const diff = p.leftVal - p.rightVal;
  const isNeg = diff < 0;

  // Map number line around [min-0.4, max+0.4]
  const minV = Math.floor(Math.min(p.leftVal, p.rightVal) * 2) / 2 - 0.5;
  const maxV = Math.ceil(Math.max(p.leftVal, p.rightVal) * 2) / 2 + 0.5;
  const mapX = (v: number) => 70 + ((v - minV) / (maxV - minV)) * 520;

  const sumCoeff = a + b;
  const approxSum = sumCoeff * Math.sqrt(radicand);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        {mode === 'abs' ? (
          <>
            <text x={330} y={30} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              实数去绝对值：先比大小判正负，再“大减小”
            </text>

            {/* Step 1 box */}
            <rect x={44} y={46} width={572} height={54} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e40af">
              估算比较：{p.leftExpr} ≈ {p.leftVal.toFixed(3)}，{p.rightExpr} ≈ {p.rightVal.toFixed(3)}
            </text>
            <text x={330} y={92} textAnchor="middle" fontSize={14} fontWeight={800} fill={isNeg ? '#be123c' : '#047857'}>
              所以 {p.leftExpr} - {p.rightExpr} {isNeg ? '< 0（负数，去绝对值要变号）' : '> 0（正数，去绝对值保持不变）'}
            </text>

            {/* Number line showing distance */}
            <line x1={55} y1={168} x2={605} y2={168} stroke="#334155" strokeWidth={2.5} />
            <line
              x1={mapX(p.leftVal)}
              y1={168}
              x2={mapX(p.rightVal)}
              y2={168}
              stroke="#0ea5e9"
              strokeWidth={7}
              strokeLinecap="round"
            />
            <circle cx={mapX(p.leftVal)} cy={168} r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
            <text x={mapX(p.leftVal)} y={148} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8">
              {p.leftExpr} ({p.leftVal.toFixed(2)})
            </text>

            <circle cx={mapX(p.rightVal)} cy={168} r={7} fill="#ea580c" stroke="#ffffff" strokeWidth={2} />
            <text x={mapX(p.rightVal)} y={196} textAnchor="middle" fontSize={13} fontWeight={800} fill="#c2410c">
              {p.rightExpr} ({p.rightVal.toFixed(2)})
            </text>

            <text
              x={(mapX(p.leftVal) + mapX(p.rightVal)) / 2}
              y={130}
              textAnchor="middle"
              fontSize={12}
              fontWeight={700}
              fill="#0369a1"
            >
              两点距离 = {p.resultExpr} ≈ {Math.abs(diff).toFixed(3)}
            </text>

            {/* Final result box */}
            <rect x={44} y={220} width={572} height={46} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={248} textAnchor="middle" fontSize={16} fontWeight={800} fill="#065f46">
              结论：{p.label} = {p.resultExpr} ≈ {Math.abs(diff).toFixed(3)}
            </text>
          </>
        ) : (
          <>
            <text x={330} y={30} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              分配律合并同类根式：把 √{radicand} 当作一整块“标准积木”
            </text>

            {/* Formula bar */}
            <rect x={44} y={46} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={74} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e40af">
              {a}√{radicand} {b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}√{radicand} = ({a} {b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`})√{radicand} = {sumCoeff}√{radicand} ≈ {approxSum.toFixed(2)}
            </text>

            {/* Visual blocks */}
            <text x={54} y={118} fontSize={13} fontWeight={700} fill="#1d4ed8">第一组 ({a} 份)：</text>
            {Array.from({ length: a }, (_, idx) => (
              <g key={`a-${idx}`} transform={`translate(${160 + idx * 66}, 100)`}>
                <rect width={56} height={28} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.8} />
                <text x={28} y={19} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">√{radicand}</text>
              </g>
            ))}

            <text x={54} y={162} fontSize={13} fontWeight={700} fill={b >= 0 ? '#047857' : '#be123c'}>
              第二组 ({b >= 0 ? `+${b}` : b} 份)：
            </text>
            {Array.from({ length: Math.abs(b) }, (_, idx) => (
              <g key={`b-${idx}`} transform={`translate(${160 + idx * 66}, 144)`}>
                <rect
                  width={56}
                  height={28}
                  rx={6}
                  fill={b >= 0 ? '#d1fae5' : '#ffe4e6'}
                  stroke={b >= 0 ? '#059669' : '#e11d48'}
                  strokeWidth={1.8}
                  strokeDasharray={b < 0 ? '4 3' : undefined}
                />
                <text x={28} y={19} textAnchor="middle" fontSize={13} fontWeight={800} fill={b >= 0 ? '#065f46' : '#be123c'}>
                  {b >= 0 ? `+√${radicand}` : `-√${radicand}`}
                </text>
              </g>
            ))}

            {/* Result summary */}
            <rect x={44} y={200} width={572} height={64} rx={10} fill="#fefce8" stroke="#fde047" />
            <text x={330} y={226} textAnchor="middle" fontSize={14} fontWeight={800} fill="#854d0e">
              合并结果：{sumCoeff === 0 ? '全部抵消，等于 0' : `共剩 ${sumCoeff} 块 √${radicand}，即 ${sumCoeff}√${radicand}`}
            </text>
            <text x={330} y={248} textAnchor="middle" fontSize={12} fontWeight={600} fill="#a16207">
              避坑提醒：只有根号里完全相同的根式才能直接加减合并；√2 + √3 不能写成 √5！
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('abs')}
          style={{
            padding: '6px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'abs' ? '#0284c7' : '#cbd5e1',
            background: mode === 'abs' ? '#0284c7' : '#ffffff',
            color: mode === 'abs' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          去绝对值（比大小）
        </button>
        <button
          type="button"
          onClick={() => setMode('combine')}
          style={{
            padding: '6px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'combine' ? '#0284c7' : '#cbd5e1',
            background: mode === 'combine' ? '#0284c7' : '#ffffff',
            color: mode === 'combine' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          合并同类根式
        </button>

        {mode === 'abs' ? (
          ABS_PRESETS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPresetIdx(idx)}
              style={{
                padding: '5px 10px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: presetIdx === idx ? '#2563eb' : '#cbd5e1',
                background: presetIdx === idx ? '#eff6ff' : '#ffffff',
                color: presetIdx === idx ? '#1d4ed8' : '#334155',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))
        ) : (
          <>
            {[2, 3, 5].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setRadicand(k)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 8,
                  border: '1px solid',
                  borderColor: radicand === k ? '#2563eb' : '#cbd5e1',
                  background: radicand === k ? '#eff6ff' : '#ffffff',
                  color: radicand === k ? '#1d4ed8' : '#334155',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                √{k}
              </button>
            ))}
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
              a={a}
              <input type="range" min={1} max={5} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
              b={b}
              <input type="range" min={-4} max={4} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} />
            </label>
          </>
        )}
      </div>
    </div>
  );
}
