'use client';

import React, { useState } from 'react';

type CaseId = 'std' | 'cancel' | 'frac' | 'param';

export default function QuadraticEqConceptG9Lab() {
  const [cid, setCid] = useState<CaseId>('std');
  const [mVal, setMVal] = useState<number>(2);

  // Param case: (m - 1)x^2 + 2x - 3 = 0
  const paramA = mVal - 1;
  const paramOk = paramA !== 0;

  const isPass = cid === 'std' || (cid === 'param' && paramOk);

  const info = {
    std: {
      raw: '3x² - 5x = 2',
      simplified: '3x² - 5x - 2 = 0',
      check1: true,
      check2: true,
      check3: true,
      a: '3',
      b: '-5',
      c: '-2',
      note: '先移项使右边为 0，再连同符号读取 a、b、c！',
    },
    cancel: {
      raw: '(x + 1)² = x² + 3x',
      simplified: '-x + 1 = 0',
      check1: true,
      check2: true,
      check3: false,
      a: '0 (被消掉!)',
      b: '-1',
      c: '1',
      note: '高频陷阱！展开后 x² 与右边 x² 抵消，实为一元一次方程！',
    },
    frac: {
      raw: 'x² + 1/x = 2',
      simplified: '分母含未知数 x',
      check1: false,
      check2: true,
      check3: false,
      a: '-',
      b: '-',
      c: '-',
      note: '未知数出现在分母中，是分式方程，不是整式方程！',
    },
    param: {
      raw: `(m - 1)x² + 2x - 3 = 0  (m = ${mVal})`,
      simplified: paramOk ? `${paramA === 1 ? '' : paramA === -1 ? '-' : paramA}x² + 2x - 3 = 0` : '2x - 3 = 0（退化为一次！）',
      check1: true,
      check2: true,
      check3: paramOk,
      a: String(paramA),
      b: '2',
      c: '-3',
      note: paramOk ? '二次项系数 m - 1 ≠ 0，满足一元二次方程定义！' : '当 m = 1 时，二次项系数 a = 0，直接退化成一元一次方程！',
    },
  }[cid];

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
        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          一元二次方程安检门：ax² + bx + c = 0（a ≠ 0）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13.5" fontWeight="800" fill={isPass ? '#15803d' : '#dc2626'}>
          {isPass ? '✓ 安检通过：是一元二次方程' : '✗ 安检淘汰：不是一元二次方程'}
        </text>

        {/* Top Equation Transformation Banner */}
        <rect x="20" y="58" width="624" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="165" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">
          原始方程
        </text>
        <text x="165" y="104" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">
          {info.raw}
        </text>

        <text x="330" y="96" textAnchor="middle" fontSize="18" fontWeight="800" fill="#2563eb">
          ── 整理化简 ──▶
        </text>

        <text x="495" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">
          化为右边 = 0 的一般形式
        </text>
        <text x="495" y="104" textAnchor="middle" fontSize="16" fontWeight="800" fill={isPass ? '#15803d' : '#dc2626'}>
          {info.simplified}
        </text>

        {/* Middle: 3 Security Gates */}
        {[
          { ok: info.check1, title: '安检 1：整式方程', sub: info.check1 ? '分母/根号不含 x ✓' : '分母含 x，淘汰 ✗' },
          { ok: info.check2, title: '安检 2：只含 1 个未知数', sub: '仅含未知数 x ✓' },
          { ok: info.check3, title: '安检 3：化简后最高次 = 2', sub: info.check3 ? '二次项系数 a ≠ 0 ✓' : '二次项消失/系数为 0 ✗' },
        ].map((g, i) => (
          <g key={g.title} transform={`translate(${20 + i * 212}, 130)`}>
            <rect
              x="0"
              y="0"
              width="200"
              height="62"
              rx="10"
              fill={g.ok ? '#f0fdf4' : '#fef2f2'}
              stroke={g.ok ? '#86efac' : '#fca5a5'}
              strokeWidth="1.8"
            />
            <text x="14" y="25" fontSize="12.5" fontWeight="800" fill={g.ok ? '#15803d' : '#dc2626'}>
              {g.ok ? '✓' : '✗'} {g.title}
            </text>
            <text x="14" y="47" fontSize="11.5" fill="#334155">
              {g.sub}
            </text>
          </g>
        ))}

        {/* Bottom: a, b, c Coefficient Extractor */}
        <rect x="20" y="202" width="624" height="68" rx="10" fill={isPass ? '#eff6ff' : '#fff7ed'} stroke={isPass ? '#93c5fd' : '#fdba74'} />
        <text x="36" y="228" fontSize="13" fontWeight="800" fill="#0f172a">
          系数提取（务必带符号！）：  a = {info.a}   ｜   b = {info.b}   ｜   c = {info.c}
        </text>
        <text x="36" y="253" fontSize="12" fontWeight="600" fill={isPass ? '#1d4ed8' : '#c2410c'}>
          提示：{info.note}
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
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
              ['std', '3x²-5x=2 (标准)'],
              ['cancel', '(x+1)²=x²+3x (抵消坑)'],
              ['frac', 'x²+1/x=2 (分式坑)'],
              ['param', '(m-1)x²+2x-3=0 (含参)'],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              onClick={() => setCid(id)}
              style={{
                padding: '5px 10px',
                borderRadius: 7,
                border: cid === id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: cid === id ? '#eff6ff' : '#ffffff',
                color: cid === id ? '#1d4ed8' : '#334155',
                fontWeight: cid === id ? 700 : 500,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>

        {cid === 'param' && (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#dc2626', fontWeight: 700 }}>
            <span>调 m = {mVal}</span>
            <input
              type="range"
              min={-1}
              max={3}
              step={1}
              value={mVal}
              onChange={(e) => setMVal(parseInt(e.target.value, 10))}
              style={{ width: 100 }}
            />
          </label>
        )}
      </div>
    </div>
  );
}
