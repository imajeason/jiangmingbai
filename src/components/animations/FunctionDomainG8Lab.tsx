'use client';

import React, { useState } from 'react';

type Mode = 'frac' | 'combo' | 'geo';

export default function FunctionDomainG8Lab() {
  const [mode, setMode] = useState<Mode>('geo');
  const [xVal, setXVal] = useState<number>(7);

  const switchMode = (m: Mode) => {
    setMode(m);
    if (m === 'frac') setXVal(2);
    else if (m === 'combo') setXVal(1);
    else setXVal(7);
  };

  // Number line helpers for frac/combo: x in [-3, 5] -> svgX in [75, 585]
  const mapNumX = (v: number) => 75 + ((v - -3) / 8) * 510;
  // Number line for geo: x in [3, 12] -> svgX in [355, 625]
  const mapGeoX = (v: number) => 355 + ((v - 3) / 9) * 270;

  // Validity checks
  const fracValid = Math.abs(xVal - 2) > 0.01;
  const comboRadOk = xVal >= -1 - 0.001;
  const comboDenOk = Math.abs(xVal - 2) > 0.01;
  const comboValid = comboRadOk && comboDenOk;

  // Geo triangle: perimeter = 20, legs = x, base = 20 - 2x
  const baseLen = +(20 - 2 * xVal).toFixed(1);
  const geoBaseOk = baseLen > 0.01;
  const geoTriOk = 2 * xVal > baseLen + 0.01;
  const geoValid = geoBaseOk && geoTriOk;

  // Triangle drawing coordinates in left box [30..315, 70..235]
  const cx = 172;
  const baseY = 212;
  const scale = 17;
  const clampedBasePx = Math.max(0, Math.min(baseLen, 14)) * scale;
  const halfBasePx = clampedBasePx / 2;
  const legPx = xVal * scale;
  const triH = geoValid ? Math.sqrt(Math.max(0, legPx * legPx - halfBasePx * halfBasePx)) : 0;
  const clampedH = Math.min(triH, 120);

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="0 0 660 285"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          borderRadius: 12,
          border: '1px solid #e2e8f0',
        }}
      >
        {/* Header banner */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          {mode === 'frac' && '分式型：y = 1 / (x - 2)  （分母不能为 0）'}
          {mode === 'combo' && '组合型：y = √(x + 1) / (x - 2)  （被开方数 ≥ 0 且分母 ≠ 0）'}
          {mode === 'geo' && '实际几何：周长 20 的等腰三角形，腰长 x 与底边 y = 20 - 2x'}
        </text>
        <text
          x="630"
          y="35"
          textAnchor="end"
          fontSize="13"
          fontWeight="700"
          fill={
            (mode === 'frac' && fracValid) ||
            (mode === 'combo' && comboValid) ||
            (mode === 'geo' && geoValid)
              ? '#15803d'
              : '#dc2626'
          }
        >
          {mode === 'frac' && (fracValid ? `✓ 有效：y = ${(1 / (xVal - 2)).toFixed(2)}` : '✗ 无意义：分母为 0')}
          {mode === 'combo' &&
            (comboValid
              ? `✓ 有效：y = ${(Math.sqrt(xVal + 1) / (xVal - 2)).toFixed(2)}`
              : !comboRadOk
                ? '✗ 无意义：根号内为负'
                : '✗ 无意义：分母为 0')}
          {mode === 'geo' &&
            (geoValid
              ? `✓ 成立：底边 y = ${baseLen}`
              : !geoTriOk
                ? '✗ 两腰之和 ≤ 底边'
                : '✗ 底边 ≤ 0 无法构成')}
        </text>

        {mode !== 'geo' ? (
          <>
            {/* Number line stage */}
            <rect x="24" y="62" width="612" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="40" y="84" fontSize="12" fill="#64748b" fontWeight="600">
              数轴上的取值范围（绿色实线 = 允许取值，实心点 ● = 包含，空心圈 ○ = 挖空禁用）
            </text>

            {/* Base axis */}
            <line x1="55" y1="138" x2="605" y2="138" stroke="#94a3b8" strokeWidth="2.5" />
            <polygon points="612,138 602,133 602,143" fill="#94a3b8" />

            {/* Valid green highlight bars */}
            {mode === 'frac' ? (
              <>
                <line x1="55" y1="138" x2={mapNumX(2) - 7} y2="138" stroke="#16a34a" strokeWidth="5" />
                <line x1={mapNumX(2) + 7} y1="138" x2="600" y2="138" stroke="#16a34a" strokeWidth="5" />
              </>
            ) : (
              <>
                <line x1={mapNumX(-1)} y1="138" x2={mapNumX(2) - 7} y2="138" stroke="#16a34a" strokeWidth="5" />
                <line x1={mapNumX(2) + 7} y1="138" x2="600" y2="138" stroke="#16a34a" strokeWidth="5" />
                {/* Invalid left hatch */}
                <line x1="55" y1="138" x2={mapNumX(-1)} y2="138" stroke="#fca5a5" strokeWidth="4" strokeDasharray="6 4" />
              </>
            )}

            {/* Ticks */}
            {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <line x1={mapNumX(n)} y1="131" x2={mapNumX(n)} y2="145" stroke="#475569" strokeWidth="1.5" />
                <text x={mapNumX(n)} y="164" textAnchor="middle" fontSize="12" fill="#334155">
                  {n}
                </text>
              </g>
            ))}

            {/* Boundary markers */}
            {mode === 'combo' && (
              <g>
                <circle cx={mapNumX(-1)} cy="138" r="6" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
                <text x={mapNumX(-1)} y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
                  ● x = -1 可取
                </text>
              </g>
            )}
            <g>
              <circle cx={mapNumX(2)} cy="138" r="6.5" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
              <text x={mapNumX(2)} y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
                ○ x = 2 禁用
              </text>
            </g>

            {/* Current x pointer */}
            <g transform={`translate(${mapNumX(xVal)}, 138)`}>
              <polygon
                points="0,-10 -7,-22 7,-22"
                fill={(mode === 'frac' ? fracValid : comboValid) ? '#2563eb' : '#dc2626'}
              />
              <circle
                cx="0"
                cy="0"
                r="5"
                fill={(mode === 'frac' ? fracValid : comboValid) ? '#2563eb' : '#dc2626'}
              />
            </g>

            {/* Bottom diagnostic cards */}
            <rect x="24" y="198" width="296" height="72" rx="10" fill="#ffffff" stroke="#e2e8f0" />
            <text x="40" y="220" fontSize="12" fontWeight="700" fill="#475569">
              当前试探值：x = {xVal.toFixed(1)}
            </text>
            <text x="40" y="242" fontSize="13" fill={mode === 'combo' ? (comboRadOk ? '#15803d' : '#dc2626') : '#334155'}>
              {mode === 'frac'
                ? `分母检查：x - 2 = ${(xVal - 2).toFixed(1)} ${fracValid ? '≠ 0 ✓' : '= 0 ✗'}`
                : `① 根号内：x + 1 = ${(xVal + 1).toFixed(1)} ${comboRadOk ? '≥ 0 ✓' : '< 0 ✗'}`}
            </text>
            <text x="40" y="261" fontSize="13" fill={comboDenOk ? '#15803d' : '#dc2626'}>
              {mode === 'frac'
                ? `结论：取值范围为 x ≠ 2`
                : `② 分母：x - 2 = ${(xVal - 2).toFixed(1)} ${comboDenOk ? '≠ 0 ✓' : '= 0 ✗'}`}
            </text>

            <rect
              x="336"
              y="198"
              width="300"
              height="72"
              rx="10"
              fill={(mode === 'frac' ? fracValid : comboValid) ? '#f0fdf4' : '#fef2f2'}
              stroke={(mode === 'frac' ? fracValid : comboValid) ? '#86efac' : '#fca5a5'}
            />
            <text x="354" y="222" fontSize="13" fontWeight="700" fill="#0f172a">
              最终自变量取值范围
            </text>
            <text x="354" y="245" fontSize="15" fontWeight="800" fill="#1d4ed8">
              {mode === 'frac' ? 'x ≠ 2' : 'x ≥ -1 且 x ≠ 2'}
            </text>
            <text x="354" y="263" fontSize="11.5" fill="#475569">
              {mode === 'frac' ? '除 x = 2 外全体实数都合法' : '多个条件必须同时满足（取交集）'}
            </text>
          </>
        ) : (
          <>
            {/* Left: Dynamic Isosceles Triangle Stage */}
            <rect x="20" y="60" width="304" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="34" y="80" fontSize="12" fontWeight="700" fill="#475569">
              动态等腰三角形（周长 = 20）
            </text>

            {geoValid ? (
              <g>
                <polygon
                  points={`${cx},${baseY - clampedH} ${cx - halfBasePx},${baseY} ${cx + halfBasePx},${baseY}`}
                  fill="#dcfce7"
                  stroke="#16a34a"
                  strokeWidth="2.5"
                />
                {/* Labels */}
                <text x={cx - halfBasePx / 2 - 22} y={baseY - clampedH / 2} fontSize="12" fontWeight="700" fill="#15803d">
                  腰 x={xVal.toFixed(1)}
                </text>
                <text x={cx + halfBasePx / 2 + 8} y={baseY - clampedH / 2} fontSize="12" fontWeight="700" fill="#15803d">
                  腰 x={xVal.toFixed(1)}
                </text>
                <text x={cx} y={baseY + 20} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d4ed8">
                  底边 y = 20 - 2x = {baseLen}
                </text>
              </g>
            ) : !geoTriOk ? (
              <g>
                {/* Base too long, two legs cannot reach each other */}
                <line x1={cx - 110} y1={baseY} x2={cx + 110} y2={baseY} stroke="#dc2626" strokeWidth="3" />
                <line
                  x1={cx - 110}
                  y1={baseY}
                  x2={cx - 110 + xVal * 18}
                  y2={baseY - 26}
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <line
                  x1={cx + 110}
                  y1={baseY}
                  x2={cx + 110 - xVal * 18}
                  y2={baseY - 26}
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <text x={cx} y={135} textAnchor="middle" fontSize="14" fontWeight="800" fill="#dc2626">
                  两腰碰不到一起！
                </text>
                <text x={cx} y={158} textAnchor="middle" fontSize="12" fill="#991b1b">
                  2x = {(2 * xVal).toFixed(1)} ≤ 底边 {baseLen}
                </text>
                <text x={cx} y={baseY + 20} textAnchor="middle" fontSize="12" fill="#dc2626">
                  违反：三角形两边之和大于第三边
                </text>
              </g>
            ) : (
              <g>
                {/* Base <= 0 */}
                <line x1={cx} y1={105} x2={cx} y2={baseY} stroke="#dc2626" strokeWidth="3.5" strokeDasharray="5 4" />
                <text x={cx} y={145} textAnchor="middle" fontSize="14" fontWeight="800" fill="#dc2626">
                  底边消失（y = {baseLen} ≤ 0）
                </text>
                <text x={cx} y={168} textAnchor="middle" fontSize="12" fill="#991b1b">
                  两腰挤成一条线，构不成三角形
                </text>
                <text x={cx} y={baseY + 20} textAnchor="middle" fontSize="12" fill="#dc2626">
                  违反：边长必须大于 0（20 - 2x &gt; 0）
                </text>
              </g>
            )}

            {/* Right: Number line + inequality checklist */}
            <rect x="336" y="60" width="308" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="352" y="82" fontSize="12" fontWeight="700" fill="#475569">
              实际意义双约束（缺一不可！）
            </text>

            {/* Mini number line for x in [3, 12] */}
            <line x1="350" y1="126" x2="630" y2="126" stroke="#94a3b8" strokeWidth="2" />
            <line x1={mapGeoX(5) + 5} y1="126" x2={mapGeoX(10) - 5} y2="126" stroke="#16a34a" strokeWidth="5" />
            {[4, 5, 7, 10, 11].map((n) => (
              <g key={n}>
                <line x1={mapGeoX(n)} y1="120" x2={mapGeoX(n)} y2="132" stroke="#64748b" strokeWidth="1.5" />
                <text x={mapGeoX(n)} y="147" textAnchor="middle" fontSize="11" fill="#334155">
                  {n}
                </text>
              </g>
            ))}
            <circle cx={mapGeoX(5)} cy="126" r="5.5" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <circle cx={mapGeoX(10)} cy="126" r="5.5" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            {/* Moving pointer */}
            <circle cx={mapGeoX(xVal)} cy="126" r="5" fill={geoValid ? '#2563eb' : '#dc2626'} />
            <text x={mapGeoX(xVal)} y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill={geoValid ? '#2563eb' : '#dc2626'}>
              {xVal.toFixed(1)}
            </text>

            {/* Two inequality rules */}
            <rect x="350" y="162" width="280" height="44" rx="8" fill={geoTriOk ? '#f0fdf4' : '#fef2f2'} stroke={geoTriOk ? '#86efac' : '#fca5a5'} />
            <text x="362" y="180" fontSize="12" fontWeight="700" fill={geoTriOk ? '#15803d' : '#dc2626'}>
              {geoTriOk ? '✓' : '✗'} 两边之和大于第三边：2x &gt; 20 - 2x
            </text>
            <text x="362" y="198" fontSize="11.5" fill="#475569">
              解得：x &gt; 5  （当前 2x = {(2 * xVal).toFixed(1)}，底边 = {baseLen}）
            </text>

            <rect x="350" y="214" width="280" height="44" rx="8" fill={geoBaseOk ? '#f0fdf4' : '#fef2f2'} stroke={geoBaseOk ? '#86efac' : '#fca5a5'} />
            <text x="362" y="232" fontSize="12" fontWeight="700" fill={geoBaseOk ? '#15803d' : '#dc2626'}>
              {geoBaseOk ? '✓' : '✗'} 底边长度为正：20 - 2x &gt; 0
            </text>
            <text x="362" y="250" fontSize="11.5" fill="#475569">
              解得：x &lt; 10  ⇒ 综合范围：5 &lt; x &lt; 10
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(
            [
              ['geo', '实际几何：等腰三角形'],
              ['frac', '分式：1/(x-2)'],
              ['combo', '组合：√(x+1)/(x-2)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => switchMode(id)}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                border: mode === id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: mode === id ? '#eff6ff' : '#ffffff',
                color: mode === id ? '#1d4ed8' : '#334155',
                fontWeight: mode === id ? 700 : 500,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>拖动 x = {xVal.toFixed(1)}</span>
          <input
            type="range"
            min={mode === 'geo' ? 3 : -3}
            max={mode === 'geo' ? 12 : 5}
            step={0.5}
            value={xVal}
            onChange={(e) => setXVal(parseFloat(e.target.value))}
            style={{ width: 140 }}
          />
        </label>
      </div>
    </div>
  );
}
