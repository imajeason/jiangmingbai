'use client';

import React, { useState } from 'react';

type Mode = 'ceil-floor' | 'shop';

export default function LinearIneqAppsG7Lab() {
  const [mode, setMode] = useState<Mode>('ceil-floor');
  const [budget, setBudget] = useState<number>(100);
  const [spend, setSpend] = useState<number>(220);

  // Ceil-floor example:
  // 1) Budget buying pens at 13 yuan each: 13x <= budget -> floor(budget/13)
  const rawBuy = budget / 13;
  const maxPens = Math.floor(rawBuy);
  // 2) Quiz: 20 questions, +5 for right, -2 for wrong, target >= budget/2 + 20 (let's use target score = 60, 5x - 2(20-x) >= target)
  const targetScore = 60;
  const rawQuiz = (targetScore + 40) / 7; // 100/7 ≈ 14.29 -> ceil = 15
  const minRight = Math.ceil(rawQuiz);

  // Shop comparison:
  // Shop A: 100 yuan threshold, excess 80% off => if spend > 100: 100 + 0.8*(spend - 100)
  // Shop B: 50 yuan threshold, excess 90% off => if spend > 50: 50 + 0.9*(spend - 50)
  // Equal when 100 + 0.8x - 80 = 50 + 0.9x - 45 => 20 + 0.8x = 5 + 0.9x => 0.1x = 15 => x = 150!
  const costA = spend <= 100 ? spend : 100 + 0.8 * (spend - 100);
  const costB = spend <= 50 ? spend : 50 + 0.9 * (spend - 50);
  const barMax = 300;
  const wA = Math.min(360, (costA / barMax) * 360);
  const wB = Math.min(360, (costB / barMax) * 360);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        {mode === 'ceil-floor' ? (
          <>
            <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              不等式求整数解：最多买几件“向下取整”，至少答对几题“向上取整”
            </text>

            {/* Left card: Floor */}
            <rect x={36} y={48} width={286} height={214} rx={12} fill="#eff6ff" stroke="#93c5fd" />
            <text x={179} y={74} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">场景①：至多/不超过（≤）</text>
            <text x={179} y={98} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
              预算 {budget} 元，钢笔 13 元/支，最多买几支？
            </text>
            <text x={179} y={126} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1e40af">
              13x ≤ {budget}  ⇒  x ≤ {rawBuy.toFixed(2)}
            </text>
            <rect x={56} y={144} width={246} height={54} rx={8} fill="#ffffff" stroke="#3b82f6" />
            <text x={179} y={168} textAnchor="middle" fontSize={14} fontWeight={900} fill="#047857">
              向下取整：最多买 {maxPens} 支
            </text>
            <text x={179} y={188} textAnchor="middle" fontSize={11.5} fill="#475569">
              13×{maxPens}={13 * maxPens} ≤ {budget} ✓（买 {maxPens + 1} 支就超预算！）
            </text>
            <text x={179} y={244} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e40af">
              口诀：受预算“上限”卡住 → 舍去小数！
            </text>

            {/* Right card: Ceil */}
            <rect x={338} y={48} width={286} height={214} rx={12} fill="#fef3c7" stroke="#f59e0b" />
            <text x={481} y={74} textAnchor="middle" fontSize={14} fontWeight={800} fill="#b45309">场景②：至少/不低于（≥）</text>
            <text x={481} y={98} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
              20 题答对 +5 分、答错 -2 分，要 ≥ {targetScore} 分
            </text>
            <text x={481} y={126} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#92400e">
              5x - 2(20-x) ≥ {targetScore} ⇒ x ≥ {rawQuiz.toFixed(2)}
            </text>
            <rect x={358} y={144} width={246} height={54} rx={8} fill="#ffffff" stroke="#d97706" />
            <text x={481} y={168} textAnchor="middle" fontSize={14} fontWeight={900} fill="#be123c">
              向上取整：至少答对 {minRight} 题
            </text>
            <text x={481} y={188} textAnchor="middle" fontSize={11.5} fill="#475569">
              对 14 题仅 58 分不够，对 {minRight} 题得 65 分 ✓
            </text>
            <text x={481} y={244} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">
              口诀：受达标“下限”卡住 → 进一取整！
            </text>
          </>
        ) : (
          <>
            <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
              优惠方案比价模型：找出“临界消费额 x = 150 元”，分段决策！
            </text>

            <rect x={44} y={46} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={74} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">
              甲店：超 100 元部分打 8 折   |   乙店：超 50 元部分打 9 折   （当前原价：{spend} 元）
            </text>

            {/* Bar A */}
            <text x={52} y={132} fontSize={14} fontWeight={800} fill="#1d4ed8">甲店实付</text>
            <rect x={134} y={110} width={wA} height={32} rx={8} fill={costA <= costB ? '#10b981' : '#93c5fd'} />
            <text x={144 + wA} y={132} fontSize={14} fontWeight={900} fill="#1e293b">{costA.toFixed(1)} 元</text>

            {/* Bar B */}
            <text x={52} y={182} fontSize={14} fontWeight={800} fill="#c2410c">乙店实付</text>
            <rect x={134} y={160} width={wB} height={32} rx={8} fill={costB <= costA ? '#10b981' : '#fdba74'} />
            <text x={144 + wB} y={182} fontSize={14} fontWeight={900} fill="#1e293b">{costB.toFixed(1)} 元</text>

            {/* Decision bar */}
            <rect x={44} y={214} width={572} height={54} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={238} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">
              {costA < costB
                ? `结论：原价 ${spend} 元 > 150 元，选【甲店】更省 ${(costB - costA).toFixed(1)} 元！`
                : costB < costA
                ? `结论：原价 ${spend} 元 < 150 元，选【乙店】更省 ${(costA - costB).toFixed(1)} 元！`
                : '结论：正好在临界点 150 元！甲乙两店实付相同（均为 140 元）！'}
            </text>
            <text x={330} y={258} textAnchor="middle" fontSize={12} fontWeight={600} fill="#047857">
              解不等式 100 + 0.8(x - 100) &lt; 50 + 0.9(x - 50) ⇒ x &gt; 150 时甲店更划算
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('ceil-floor')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'ceil-floor' ? '#0284c7' : '#cbd5e1',
            background: mode === 'ceil-floor' ? '#0284c7' : '#ffffff',
            color: mode === 'ceil-floor' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          向上/向下取整对比
        </button>
        <button
          type="button"
          onClick={() => setMode('shop')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'shop' ? '#0284c7' : '#cbd5e1',
            background: mode === 'shop' ? '#0284c7' : '#ffffff',
            color: mode === 'shop' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          商场方案比价临界点
        </button>

        {mode === 'ceil-floor' ? (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
            调整预算 = {budget} 元
            <input type="range" min={50} max={160} step={5} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
          </label>
        ) : (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
            商品原价 x = {spend} 元
            <input type="range" min={60} max={300} step={10} value={spend} onChange={(e) => setSpend(Number(e.target.value))} />
          </label>
        )}
      </div>
    </div>
  );
}
