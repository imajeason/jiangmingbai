'use client';

import React, { useState } from 'react';

type Mode = 'inverse' | 'identity' | 'equation';

export default function FindingSquareRootsG7Lab() {
  const [mode, setMode] = useState<Mode>('inverse');
  const [valA, setValA] = useState<number>(-5);
  const [eqM, setEqM] = useState<number>(2);
  const [eqN, setEqN] = useState<number>(9);

  const absA = Math.abs(valA);
  const sqA = valA * valA;
  const rootN = Math.sqrt(eqN);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 270" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        {mode === 'inverse' && (
          <g>
            <text x={330} y={36} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e293b">
              平方与开平方：互为逆运算（二对一 ↔ 一对二）
            </text>

            {/* Left box: ±x */}
            <rect x={42} y={76} width={160} height={130} rx={14} fill="#eff6ff" stroke="#3b82f6" strokeWidth={2} />
            <text x={122} y={118} textAnchor="middle" fontSize={26} fontWeight={800} fill="#1d4ed8">
              +{absA}
            </text>
            <line x1={68} y1={141} x2={176} y2={141} stroke="#bfdbfe" strokeWidth={1.5} />
            <text x={122} y={178} textAnchor="middle" fontSize={26} fontWeight={800} fill="#d97706">
              -{absA}
            </text>

            {/* Top arrow: Square */}
            <path d="M 212 108 Q 330 56 446 108" fill="none" stroke="#0284c7" strokeWidth={3} />
            <polygon points="452,110 440,101 443,114" fill="#0284c7" />
            <rect x={268} y={64} width={124} height={28} rx={14} fill="#0284c7" />
            <text x={330} y={83} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">
              平方运算 (x²)
            </text>

            {/* Bottom arrow: Square Root */}
            <path d="M 448 176 Q 330 226 214 176" fill="none" stroke="#10b981" strokeWidth={3} />
            <polygon points="208,174 220,183 217,170" fill="#10b981" />
            <rect x={262} y={188} width={136} height={28} rx={14} fill="#10b981" />
            <text x={330} y={207} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">
              开平方运算 (±√)
            </text>

            {/* Right box: a = x² */}
            <rect x={458} y={96} width={160} height={90} rx={14} fill="#ecfdf5" stroke="#10b981" strokeWidth={2} />
            <text x={538} y={132} textAnchor="middle" fontSize={13} fill="#047857" fontWeight={700}>
              结果 a = x²
            </text>
            <text x={538} y={168} textAnchor="middle" fontSize={30} fontWeight={800} fill="#065f46">
              {sqA}
            </text>

            <text x={330} y={248} textAnchor="middle" fontSize={13} fill="#475569">
              因为 (+{absA})² = {sqA} 且 (-{absA})² = {sqA}，所以 {sqA} 的平方根是 ±{absA}
            </text>
          </g>
        )}

        {mode === 'identity' && (
          <g>
            <text x={330} y={36} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e293b">
              高频易错对比：√(a²) = |a|  vs  (√a)² = a (a ≥ 0)
            </text>

            {/* Left card: sqrt(a^2) */}
            <rect x={30} y={64} width={286} height={176} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={2} />
            <text x={173} y={94} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0369a1">
              先平方、再开方：√(a²) = |a|
            </text>
            <text x={173} y={132} textAnchor="middle" fontSize={18} fontWeight={700} fill="#1e293b">
              a = {valA} → a² = {sqA}
            </text>
            <text x={173} y={170} textAnchor="middle" fontSize={20} fontWeight={800} fill="#0284c7">
              √({valA}²) = √{sqA} = {absA}
            </text>
            <text x={173} y={214} textAnchor="middle" fontSize={12} fill="#64748b">
              a 可正可负，结果永远是非负数 |a|
            </text>

            {/* Right card: (sqrt(a))^2 */}
            <rect x={344} y={64} width={286} height={176} rx={12} fill="#ffffff" stroke={valA >= 0 ? '#10b981' : '#ef4444'} strokeWidth={2} />
            <text x={487} y={94} textAnchor="middle" fontSize={15} fontWeight={800} fill={valA >= 0 ? '#047857' : '#dc2626'}>
              先开方、再平方：(√a)² = a
            </text>
            {valA >= 0 ? (
              <g>
                <text x={487} y={132} textAnchor="middle" fontSize={18} fontWeight={700} fill="#1e293b">
                  a = {valA} ≥ 0，√{valA} 有意义
                </text>
                <text x={487} y={170} textAnchor="middle" fontSize={20} fontWeight={800} fill="#059669">
                  (√{valA})² = {valA}
                </text>
                <text x={487} y={214} textAnchor="middle" fontSize={12} fill="#64748b">
                  先开方要求被开方数 a 必须 ≥ 0
                </text>
              </g>
            ) : (
              <g>
                <text x={487} y={142} textAnchor="middle" fontSize={18} fontWeight={800} fill="#dc2626">
                  √({valA}) 无意义！
                </text>
                <text x={487} y={178} textAnchor="middle" fontSize={13} fill="#991b1b">
                  负数不能先开平方，此式不成立
                </text>
                <text x={487} y={214} textAnchor="middle" fontSize={12} fill="#64748b">
                  切换 a ≥ 0 即可看到两式结果相同
                </text>
              </g>
            )}
          </g>
        )}

        {mode === 'equation' && (
          <g>
            <text x={330} y={36} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e293b">
              用直接开平方法解方程：(x - {eqM})² = {eqN}
            </text>

            <rect x={60} y={62} width={540} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={90} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1d4ed8">
              第一步（整体开平方）：x - {eqM} = ±√{eqN} = ±{rootN}
            </text>

            <rect x={60} y={122} width={255} height={58} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={187} y={146} textAnchor="middle" fontSize={13} fill="#047857" fontWeight={700}>
              分支 1（取正根）
            </text>
            <text x={187} y={168} textAnchor="middle" fontSize={16} fontWeight={800} fill="#065f46">
              x - {eqM} = +{rootN}  ⇒  x₁ = {eqM + rootN}
            </text>

            <rect x={345} y={122} width={255} height={58} rx={10} fill="#fffbeb" stroke="#fcd34d" />
            <text x={472} y={146} textAnchor="middle" fontSize={13} fill="#b45309" fontWeight={700}>
              分支 2（取负根）
            </text>
            <text x={472} y={168} textAnchor="middle" fontSize={16} fontWeight={800} fill="#92400e">
              x - {eqM} = -{rootN}  ⇒  x₂ = {eqM - rootN}
            </text>

            <rect x={120} y={198} width={420} height={42} rx={10} fill="#f1f5f9" stroke="#cbd5e1" />
            <text x={330} y={224} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0f172a">
              验算：({eqM + rootN} - {eqM})² = {eqN}，({eqM - rootN} - {eqM})² = {eqN} ✓
            </text>
          </g>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[
          { k: 'inverse' as Mode, label: '逆运算图示' },
          { k: 'identity' as Mode, label: '√(a²) 与 (√a)² 对比' },
          { k: 'equation' as Mode, label: '开平方解方程' },
        ].map((tab) => (
          <button
            key={tab.k}
            type="button"
            onClick={() => setMode(tab.k)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: mode === tab.k ? '#0284c7' : '#cbd5e1',
              background: mode === tab.k ? '#0284c7' : '#ffffff',
              color: mode === tab.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}

        {mode !== 'equation' ? (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
            调节 a = {valA}
            <input type="range" min={-8} max={8} step={1} value={valA} onChange={(e) => setValA(Number(e.target.value))} />
          </label>
        ) : (
          <div style={{ marginLeft: 'auto', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', fontSize: 13, fontWeight: 700, color: '#334155' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              m = {eqM}
              <input type="range" min={1} max={5} step={1} value={eqM} onChange={(e) => setEqM(Number(e.target.value))} />
            </label>
            {[4, 9, 16, 25].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setEqN(n)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  border: '1px solid',
                  borderColor: eqN === n ? '#10b981' : '#cbd5e1',
                  background: eqN === n ? '#ecfdf5' : '#ffffff',
                  color: eqN === n ? '#047857' : '#475569',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                n={n}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
