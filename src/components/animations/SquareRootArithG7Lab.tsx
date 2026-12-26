'use client';

import React, { useState } from 'react';

const PRESETS = [
  { a: 16, label: 'a = 16' },
  { a: 9, label: 'a = 9' },
  { a: 25, label: 'a = 25' },
  { a: 2, label: 'a = 2' },
  { a: 0, label: 'a = 0' },
  { a: -4, label: 'a = -4' },
];

export default function SquareRootArithG7Lab() {
  const [a, setA] = useState<number>(16);
  const [showBoth, setShowBoth] = useState<boolean>(true);

  const valid = a >= 0;
  const root = valid ? Math.sqrt(a) : 0;
  const isInt = valid && Number.isInteger(root);
  const rootStr = !valid ? '不存在' : isInt ? String(root) : `√${a} ≈ ${root.toFixed(2)}`;

  // Square side length in SVG
  const sidePx = valid ? Math.min(130, Math.max(18, root * 24)) : 0;

  // Number line mapping [-6, 6] -> [330, 620]
  const mapX = (v: number) => 475 + v * 22;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        {/* Left panel: Geometric Square */}
        <rect x={16} y={16} width={250} height={248} rx={12} fill="#ffffff" stroke="#e2e8f0" />
        <text x={141} y={40} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e293b">
          几何意义：正方形面积 S = {a}
        </text>

        {valid && a > 0 ? (
          <g>
            <rect
              x={141 - sidePx / 2}
              y={150 - sidePx / 2}
              width={sidePx}
              height={sidePx}
              fill="rgba(14, 165, 233, 0.16)"
              stroke="#0284c7"
              strokeWidth={2.5}
              rx={4}
            />
            <text x={141} y={155} textAnchor="middle" fontSize={16} fontWeight={800} fill="#0369a1">
              S = {a}
            </text>
            <text x={141} y={150 + sidePx / 2 + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0284c7">
              边长 = √{a} = {isInt ? root : root.toFixed(2)}
            </text>
          </g>
        ) : a === 0 ? (
          <g>
            <circle cx={141} cy={150} r={5} fill="#0284c7" />
            <text x={141} y={182} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0284c7">
              面积为 0 → 退化为一个点，√0 = 0
            </text>
          </g>
        ) : (
          <g>
            <rect x={76} y={96} width={130} height={100} rx={10} fill="#fef2f2" stroke="#fca5a5" strokeDasharray="6 4" />
            <text x={141} y={142} textAnchor="middle" fontSize={15} fontWeight={800} fill="#dc2626">
              负数没有平方根
            </text>
            <text x={141} y={168} textAnchor="middle" fontSize={12} fill="#991b1b">
              任何实数的平方都 ≥ 0
            </text>
          </g>
        )}

        {/* Right panel: Number Line & Dual Roots */}
        <rect x={282} y={16} width={362} height={248} rx={12} fill="#ffffff" stroke="#e2e8f0" />
        <text x={463} y={40} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e293b">
          数轴对比：平方根 (±√a) vs 算术平方根 (√a)
        </text>

        {/* Axis */}
        <line x1={315} y1={145} x2={628} y2={145} stroke="#475569" strokeWidth={2} />
        <polygon points="632,145 623,140 623,150" fill="#475569" />
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((tick) => (
          <g key={tick}>
            <line x1={mapX(tick)} y1={140} x2={mapX(tick)} y2={150} stroke="#64748b" strokeWidth={1.5} />
            <text x={mapX(tick)} y={166} textAnchor="middle" fontSize={11} fill="#64748b">
              {tick}
            </text>
          </g>
        ))}

        {valid && (
          <g>
            {/* Positive root (Arithmetic square root) */}
            <circle cx={mapX(root)} cy={145} r={8} fill="#0284c7" stroke="#ffffff" strokeWidth={2} />
            <text x={mapX(root)} y={120} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0284c7">
              +{isInt ? root : `√${a}`}
            </text>
            <text x={mapX(root)} y={103} textAnchor="middle" fontSize={11} fill="#0369a1">
              算术平方根
            </text>

            {/* Negative root */}
            {showBoth && a > 0 && (
              <g>
                <circle cx={mapX(-root)} cy={145} r={8} fill="#f59e0b" stroke="#ffffff" strokeWidth={2} />
                <text x={mapX(-root)} y={120} textAnchor="middle" fontSize={13} fontWeight={800} fill="#d97706">
                  -{isInt ? root : `√${a}`}
                </text>
                <text x={mapX(-root)} y={103} textAnchor="middle" fontSize={11} fill="#b45309">
                  负平方根
                </text>
                <path
                  d={`M ${mapX(-root)} 175 Q ${mapX(0)} 202 ${mapX(root)} 175`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
                <text x={mapX(0)} y={204} textAnchor="middle" fontSize={11} fill="#64748b">
                  互为相反数，关于原点对称
                </text>
              </g>
            )}
          </g>
        )}

        {/* Summary badge */}
        <rect x={302} y={216} width={322} height={36} rx={8} fill={valid ? '#f0f9ff' : '#fef2f2'} stroke={valid ? '#bae6fd' : '#fecaca'} />
        <text x={463} y={239} textAnchor="middle" fontSize={13} fontWeight={700} fill={valid ? '#0369a1' : '#dc2626'}>
          {valid
            ? a === 0
              ? '0 的平方根 = 0，算术平方根 = 0'
              : `平方根：±${rootStr} ｜ 算术平方根：${rootStr}`
            : '被开方数 a < 0 时，√a 无意义（双重非负性）'}
        </text>
      </svg>

      {/* Controls directly below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {PRESETS.map((p) => (
          <button
            key={p.a}
            type="button"
            onClick={() => setA(p.a)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: a === p.a ? '#0284c7' : '#cbd5e1',
              background: a === p.a ? '#0284c7' : '#ffffff',
              color: a === p.a ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowBoth((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '6px 12px',
            borderRadius: 8,
            border: '1px solid #f59e0b',
            background: showBoth ? '#fffbeb' : '#ffffff',
            color: '#b45309',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showBoth ? '当前：显示全部平方根 (±)' : '当前：仅看算术平方根 (+)'}
        </button>
      </div>
    </div>
  );
}
