'use client';

import React, { useState } from 'react';

export default function RationalMixedG8Lab() {
  // Classic trap: (1 - 1/(x+1)) ÷ (x / (x^2 - 1))
  // Simplifies to: (x/(x+1)) * ((x+1)(x-1)/x) = x - 1
  // Forbidden x values:
  //   x = -1 (denom x+1 = 0, and x^2-1 = 0)
  //   x = 1  (denom x^2-1 = 0)
  //   x = 0  (divisor numerator x = 0 -> dividing by 0!)
  const [x, setX] = useState<number>(2);

  let errMsg: string | null = null;
  if (x === -1) errMsg = '❌ 踩雷！x = -1 使原式分母 (x+1) 和 (x²-1) 为 0，无意义！';
  else if (x === 1) errMsg = '❌ 踩雷！x = 1 使原式除数分母 (x²-1) 为 0，无意义！';
  else if (x === 0) errMsg = '❌ 隐蔽大雷！x = 0 使除数 x/(x²-1) 整体为 0（除以 0 无意义）！';

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          分式化简求值“排雷器”：自选 x 代入时，必须避开原式与除数所有为 0 的雷点！
        </text>

        <rect x={44} y={42} width={572} height={76} rx={12} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={70} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e3a8a">
          原式：(1 - 1/(x + 1)) ÷ [x / (x² - 1)]
        </text>
        <text x={330} y={100} textAnchor="middle" fontSize={14} fontWeight={800} fill="#047857">
          化简：[x / (x + 1)] × [(x + 1)(x - 1) / x] = x - 1
        </text>

        {/* Minefield readout */}
        <rect
          x={44}
          y={132}
          width={572}
          height={76}
          rx={12}
          fill={errMsg ? '#fff1f2' : '#dcfce7'}
          stroke={errMsg ? '#e11d48' : '#16a34a'}
          strokeWidth={2}
        />
        <text x={330} y={162} textAnchor="middle" fontSize={15.5} fontWeight={900} fill={errMsg ? '#be123c' : '#15803d'}>
          {errMsg ? errMsg : `✓ 安全通关！代入 x = ${x}，原式 = ${x} - 1 = ${x - 1}`}
        </text>
        <text x={330} y={190} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
          {errMsg
            ? '即使化简后的 x - 1 能算出数，原式在这里根本没有意义，考场选它直接扣光！'
            : '已通过全部三道防线检验：x ≠ -1，x ≠ 1，且 x ≠ 0！'}
        </text>

        <rect x={44} y={222} width={572} height={48} rx={10} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={244} textAnchor="middle" fontSize={13} fontWeight={900} fill="#854d0e">
          排雷总口诀：一查原式所有分母 ≠ 0；二查除数的【分子】也 ≠ 0（因为翻倒数后它会变分母）！
        </text>
        <text x={330} y={262} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#a16207">
          本题禁区：x ∈ &#123; -1, 0, 1 &#125;，安全可选 x = 2 或 x = -2！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>自选一个 x 代入检验：</span>
        {[-2, -1, 0, 1, 2, 3].map((v) => {
          const isMine = v === -1 || v === 0 || v === 1;
          return (
            <button
              key={v}
              type="button"
              onClick={() => setX(v)}
              style={{
                padding: '5px 11px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: x === v ? (isMine ? '#e11d48' : '#16a34a') : '#cbd5e1',
                background: x === v ? (isMine ? '#e11d48' : '#16a34a') : '#ffffff',
                color: x === v ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              x = {v}
            </button>
          );
        })}
      </div>
    </div>
  );
}
