'use client';

import React, { useState } from 'react';

type ModelKey = 'work' | 'speed' | 'sales';

const MODELS: Array<{
  key: ModelKey;
  label: string;
  story: string;
  varDef: string;
  eq: string;
  sol: string;
  check: string;
}> = [
  {
    key: 'work',
    label: '① 工程提效模型',
    story: '修一条 600m 路，乙队每天比甲队多修 10m，结果乙队提前 3 天完工。求甲队每天修多少米？',
    varDef: '设甲队每天修 x 米，则乙队每天修 (x + 10) 米',
    eq: '600 / x  -  600 / (x + 10)  =  3   （甲时间 - 乙时间 = 3 天）',
    sol: '去分母化简：x² + 10x - 2000 = 0 ⇒ (x + 50)(x - 40) = 0 ⇒ x = 40（舍负）',
    check: '双重检验：x=40 使公分母 x(x+10)≠0 ✓ 且为正数 ✓，答：甲队每天修 40 米。',
  },
  {
    key: 'speed',
    label: '② 高铁提速模型',
    story: '两城相距 300 km，提速后速度是原来的 1.5 倍，行驶时间少用 1 小时。求原来速度？',
    varDef: '设原来速度为 x km/h，则提速后速度为 1.5x km/h',
    eq: '300 / x  -  300 / (1.5x)  =  1   （原时间 - 新时间 = 1 小时）',
    sol: '化简：300/x - 200/x = 1 ⇒ 100/x = 1 ⇒ x = 100 km/h',
    check: '双重检验：x=100 使 1.5x≠0 ✓ 且 3h - 2h = 1h ✓，答：原速度 100 km/h。',
  },
  {
    key: 'sales',
    label: '③ 销售进货模型',
    story: '用 2400 元购进一批文具，涨价 10 元/件后再花 3000 元购进，两次购进件数相同。求原单价？',
    varDef: '设原单价为 x 元/件，则涨价后单价为 (x + 10) 元/件',
    eq: '2400 / x  =  3000 / (x + 10)   （第一次件数 = 第二次件数）',
    sol: '交叉相乘：2400(x + 10) = 3000x ⇒ 600x = 24000 ⇒ x = 40 元',
    check: '双重检验：x=40 使公分母不为 0 ✓ 且均为 60 件 ✓，答：原单价 40 元。',
  },
];

export default function FracEqAppsG8Lab() {
  const [mKey, setMKey] = useState<ModelKey>('speed');
  const m = MODELS.find((x) => x.key === mKey) || MODELS[1];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          分式方程应用题三大模型：抓“时间差 / 数量等”列方程，答前必须【双重检验】！
        </text>

        <rect x={36} y={42} width={588} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={70} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e3a8a">{m.story}</text>

        <rect x={36} y={100} width={588} height={36} rx={8} fill="#ffffff" stroke="#cbd5e1" />
        <text x={56} y={123} fontSize={13} fontWeight={800} fill="#334155">① 设未知数：{m.varDef}</text>

        <rect x={36} y={144} width={588} height={38} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={56} y={168} fontSize={13.5} fontWeight={900} fill="#92400e">② 列方程：{m.eq}</text>

        <rect x={36} y={190} width={588} height={34} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={56} y={212} fontSize={12.5} fontWeight={800} fill="#0369a1">③ 求解：{m.sol}</text>

        <rect x={36} y={232} width={588} height={38} rx={8} fill="#dcfce7" stroke="#16a34a" />
        <text x={56} y={256} fontSize={12.5} fontWeight={900} fill="#15803d">④ {m.check}</text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {MODELS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setMKey(item.key)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: mKey === item.key ? '#0284c7' : '#cbd5e1',
              background: mKey === item.key ? '#0284c7' : '#ffffff',
              color: mKey === item.key ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
