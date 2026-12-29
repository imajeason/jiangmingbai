'use client';

import React, { useState } from 'react';

type AppTab = 'calc' | 'div' | 'geo';

export default function FactoringAppsG8Lab() {
  const [tab, setTab] = useState<AppTab>('calc');

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          因式分解三大实战威力：秒算大数、秒证整除、秒判三角形形状！
        </text>

        {tab === 'calc' && (
          <>
            <rect x={44} y={50} width={572} height={54} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={84} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e3a8a">速算：2026² - 2025² = ？</text>

            <rect x={44} y={118} width={572} height={64} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={330} y={146} textAnchor="middle" fontSize={15} fontWeight={800} fill="#047857">
              用平方差拆成积：(2026 + 2025) × (2026 - 2025)
            </text>
            <text x={330} y={172} textAnchor="middle" fontSize={16} fontWeight={900} fill="#15803d">= 4051 × 1 = 4051（口算 3 秒搞定！）</text>

            <rect x={44} y={196} width={572} height={64} rx={10} fill="#fefce8" stroke="#fde047" />
            <text x={330} y={224} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#854d0e">
              同理：99² + 2×99 + 1 = (99 + 1)² = 100² = 10000
            </text>
            <text x={330} y={248} textAnchor="middle" fontSize={12} fontWeight={700} fill="#a16207">大数运算绝不硬乘，先观察公式结构因式分解！</text>
          </>
        )}

        {tab === 'div' && (
          <>
            <rect x={44} y={50} width={572} height={54} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={84} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">证明：25⁷ - 5¹² 能被 120 整除</text>

            <rect x={44} y={118} width={572} height={82} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={66} y={146} fontSize={14} fontWeight={800} fill="#1d4ed8">① 统一底数：25⁷ - 5¹² = (5²)⁷ - 5¹² = 5¹⁴ - 5¹²</text>
            <text x={66} y={178} fontSize={14} fontWeight={900} fill="#047857">② 提公因式：= 5¹²(5² - 1) = 5¹² × 24 = 5¹¹ × (5 × 24) = 5¹¹ × 120！</text>

            <rect x={44} y={214} width={572} height={48} rx={10} fill="#dcfce7" stroke="#16a34a" />
            <text x={330} y={244} textAnchor="middle" fontSize={14} fontWeight={900} fill="#15803d">
              结论：因为含有因数 120，所以 25⁷ - 5¹² 一定能被 120 整除！
            </text>
          </>
        )}

        {tab === 'geo' && (
          <>
            <rect x={44} y={50} width={572} height={54} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={84} textAnchor="middle" fontSize={17} fontWeight={900} fill="#1e3a8a">已知 △ABC 三边满足 a² - b² + ac - bc = 0，判形状</text>

            <rect x={44} y={118} width={572} height={82} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={66} y={146} fontSize={14} fontWeight={800} fill="#1d4ed8">① 分组分解：(a + b)(a - b) + c(a - b) = 0</text>
            <text x={66} y={178} fontSize={14} fontWeight={900} fill="#047857">② 提公因式：(a - b)(a + b + c) = 0</text>

            <rect x={44} y={214} width={572} height={48} rx={10} fill="#dcfce7" stroke="#16a34a" />
            <text x={330} y={244} textAnchor="middle" fontSize={14} fontWeight={900} fill="#15803d">
              ∵ 三边均为正数，a + b + c &gt; 0 ⇒ 必有 a - b = 0 即 a = b（等腰三角形！）
            </text>
          </>
        )}
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'calc' as const, l: '① 大数简便计算' },
          { k: 'div' as const, l: '② 整除性证明' },
          { k: 'geo' as const, l: '③ 判定三角形形状' },
        ]).map((t) => (
          <button
            key={t.k}
            type="button"
            onClick={() => setTab(t.k)}
            style={{
              padding: '5px 12px',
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
            {t.l}
          </button>
        ))}
      </div>
    </div>
  );
}
