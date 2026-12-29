'use client';

import React, { useState } from 'react';

type TypeKey = 'boat' | 'match' | 'bricks' | 'profit';

const TABS: Array<{ key: TypeKey; label: string }> = [
  { key: 'boat', label: '① 顺水逆水航行' },
  { key: 'match', label: '② 配套比例问题' },
  { key: 'bricks', label: '③ 长方形地砖拼图' },
  { key: 'profit', label: '④ 盈亏/买物问题' },
];

export default function SystemsWordTypesG7Lab() {
  const [tab, setTab] = useState<TypeKey>('boat');
  const [vBoat, setVBoat] = useState<number>(20);
  const [vWater, setVWater] = useState<number>(4);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        {tab === 'boat' && (
          <>
            <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              航行模型：顺水速度 = 静水 + 水速，逆水速度 = 静水 - 水速
            </text>
            {/* River */}
            <rect x={44} y={48} width={572} height={116} rx={12} fill="#e0f2fe" stroke="#7dd3fc" />
            <text x={330} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0369a1">
              水流方向向右 →（水速 y = {vWater} km/h）
            </text>

            {/* Downstream */}
            <rect x={76} y={84} width={220} height={32} rx={8} fill="#dcfce7" stroke="#16a34a" />
            <text x={186} y={105} textAnchor="middle" fontSize={13} fontWeight={800} fill="#15803d">
              顺水 →：{vBoat} + {vWater} = {vBoat + vWater} km/h
            </text>

            {/* Upstream */}
            <rect x={364} y={84} width={220} height={32} rx={8} fill="#ffe4e6" stroke="#e11d48" />
            <text x={474} y={105} textAnchor="middle" fontSize={13} fontWeight={800} fill="#be123c">
              ← 逆水：{vBoat} - {vWater} = {vBoat - vWater} km/h
            </text>

            <text x={330} y={146} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0c4a6e">
              若甲乙两港相距 {(vBoat + vWater) * 2} km：顺水需 2h，逆水需 {(((vBoat + vWater) * 2) / (vBoat - vWater)).toFixed(2).replace(/\.?0+$/, '')}h
            </text>

            <rect x={44} y={180} width={572} height={84} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={330} y={206} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1e40af">
              核心方程组：① x + y = 顺水速度   ② x - y = 逆水速度
            </text>
            <text x={330} y={232} textAnchor="middle" fontSize={13} fontWeight={700} fill="#047857">
              加减秒解：静水速度 x = (顺水 + 逆水) ÷ 2 = {vBoat}，水速 y = (顺水 - 逆水) ÷ 2 = {vWater}
            </text>
            <text x={330} y={254} textAnchor="middle" fontSize={11.5} fill="#64748b">
              拖动下方滑块体验船速与水速变化如何直接改变顺/逆水速度
            </text>
          </>
        )}

        {tab === 'match' && (
          <>
            <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              配套模型：1 个桌面配 4 条桌腿 ⇒ “桌腿总数 = 4 × 桌面总数”
            </text>
            {/* Table visual */}
            <rect x={76} y={64} width={150} height={20} rx={4} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2} />
            <rect x={88} y={84} width={12} height={52} fill="#fcd34d" stroke="#b45309" strokeWidth={1.5} />
            <rect x={118} y={84} width={12} height={52} fill="#fcd34d" stroke="#b45309" strokeWidth={1.5} />
            <rect x={172} y={84} width={12} height={52} fill="#fcd34d" stroke="#b45309" strokeWidth={1.5} />
            <rect x={202} y={84} width={12} height={52} fill="#fcd34d" stroke="#b45309" strokeWidth={1.5} />
            <text x={151} y={158} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e293b">1 桌面 : 4 桌腿</text>

            {/* Formula box */}
            <rect x={266} y={54} width={350} height={116} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={284} y={80} fontSize={13} fontWeight={800} fill="#1e40af">例：12 立方米木料，1 m³ 做 20 桌面或 400 桌腿</text>
            <text x={284} y={106} fontSize={13} fontWeight={700} fill="#334155">设 x m³ 做桌面，y m³ 做桌腿：</text>
            <text x={284} y={132} fontSize={13.5} fontWeight={800} fill="#1d4ed8">① x + y = 12（木料总量）</text>
            <text x={284} y={156} fontSize={13.5} fontWeight={800} fill="#be123c">② 4 × (20x) = 400y（腿数是面数的 4 倍！）</text>

            <rect x={44} y={188} width={572} height={76} rx={10} fill="#fefce8" stroke="#fde047" />
            <text x={330} y={216} textAnchor="middle" fontSize={14} fontWeight={800} fill="#854d0e">
              高频避坑：千万别把“4”乘在桌腿那边！少的一方（桌面）× 4 = 多的一方（桌腿）
            </text>
            <text x={330} y={244} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#047857">
              解得：x = 10 m³（200 桌面），y = 2 m³（800 桌腿），正好配套 200 张桌子！
            </text>
          </>
        )}

        {tab === 'bricks' && (
          <>
            <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              几何拼图模型：看“大长方形的对边相等”列方程组
            </text>
            {/* 8 identical bricks: 5 vertical on top? Classic: 2 horizontal on top (2x), 3 vertical + ... Let's draw classic 8 bricks: top 1 horizontal (x) + bottom 3 vertical (3y) => x = 3y, height x + y = 40 */}
            <g transform="translate(76, 56)">
              {/* Big rectangle: width 180 (x=30), height 120 (x+y=40 => y=10) */}
              {/* Top horizontal brick: 180 x 30 -> width=x, height=y */}
              <rect x={0} y={0} width={180} height={36} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={2} />
              <text x={90} y={23} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1e3a8a">横放：长 x，宽 y</text>
              {/* Bottom 3 vertical bricks: each 60 x 108 -> width=y, height=x */}
              {[0, 60, 120].map((bx, i) => (
                <g key={i}>
                  <rect x={bx} y={36} width={60} height={96} fill="#bbf7d0" stroke="#15803d" strokeWidth={2} />
                  <text x={bx + 30} y={88} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#166534">竖放</text>
                </g>
              ))}
              {/* Dimension labels */}
              <text x={90} y={150} textAnchor="middle" fontSize={12} fontWeight={800} fill="#15803d">底边 = 3y</text>
              <text x={-12} y={70} textAnchor="end" fontSize={12} fontWeight={800} fill="#be123c">总高</text>
              <text x={-12} y={86} textAnchor="end" fontSize={12} fontWeight={800} fill="#be123c">40cm</text>
            </g>

            <rect x={290} y={56} width={326} height={140} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={308} y={82} fontSize={13.5} fontWeight={800} fill="#1e293b">设每块小长方形砖长 x cm，宽 y cm：</text>
            <text x={308} y={110} fontSize={13.5} fontWeight={800} fill="#1d4ed8">① 看上下对边相等：x = 3y</text>
            <text x={308} y={138} fontSize={13.5} fontWeight={800} fill="#be123c">② 看左侧总高度：y + x = 40</text>
            <text x={308} y={172} fontSize={14} fontWeight={800} fill="#047857">代入消元：y + 3y = 40 ⇒ y = 10, x = 30</text>

            <rect x={44} y={214} width={572} height={50} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={244} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#065f46">
              解题口诀：拼图题不靠猜，盯紧「大长方形的上=下、左=右」两条等量关系直接出方程！
            </text>
          </>
        )}

        {tab === 'profit' && (
          <>
            <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              古代盈亏名题《九章算术》：共买物，人出八盈三，人出七不足四
            </text>

            <rect x={44} y={50} width={274} height={96} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={181} y={76} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1d4ed8">方案一：每人出 8 钱，多 3 钱</text>
            <text x={181} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">总收钱 = 8x，比物价 y 多 3</text>
            <text x={181} y={130} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e40af">① 8x - y = 3</text>

            <rect x={342} y={50} width={274} height={96} rx={10} fill="#fae8ff" stroke="#c026d3" />
            <text x={479} y={76} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#86198f">方案二：每人出 7 钱，少 4 钱</text>
            <text x={479} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">总收钱 = 7x，比物价 y 少 4</text>
            <text x={479} y={130} textAnchor="middle" fontSize={15} fontWeight={900} fill="#a21caf">② y - 7x = 4</text>

            <rect x={44} y={166} width={572} height={98} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={196} textAnchor="middle" fontSize={14} fontWeight={800} fill="#065f46">
              ① + ② 直接消去物价 y：(8x - y) + (y - 7x) = 3 + 4  ⇒  x = 7（人）
            </text>
            <text x={330} y={224} textAnchor="middle" fontSize={14} fontWeight={800} fill="#047857">
              回代①得：y = 8 × 7 - 3 = 53（钱）
            </text>
            <text x={330} y={250} textAnchor="middle" fontSize={12} fontWeight={600} fill="#065f46">
              验算：8×7 = 56（多3）✓；7×7 = 49（少4）✓。盈亏口诀：人数 = (盈+亏) ÷ 差！
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: tab === t.key ? '#0284c7' : '#cbd5e1',
              background: tab === t.key ? '#0284c7' : '#ffffff',
              color: tab === t.key ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {t.label}
          </button>
        ))}

        {tab === 'boat' && (
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
              静水船速 x={vBoat}
              <input type="range" min={12} max={30} step={2} value={vBoat} onChange={(e) => setVBoat(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
              水速 y={vWater}
              <input type="range" min={2} max={8} step={1} value={vWater} onChange={(e) => setVWater(Number(e.target.value))} />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
