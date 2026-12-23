'use client';

import React, { useState } from 'react';

type Scenario = 'basic' | 'more' | 'less';

const SCENARIOS: Record<Scenario, { title: string; knownLabel: string; rateText: string; formulaPrefix: string }> = {
  basic: {
    title: '已知几分之几是多少',
    knownLabel: '已知部分量',
    rateText: '对应分率 = 3/5',
    formulaPrefix: '已知量 ÷ 对应分率',
  },
  more: {
    title: '比单位“1”多几分之几',
    knownLabel: '今年产量（比去年多 1/4）',
    rateText: '对应分率 = 1 + 1/4 = 5/4',
    formulaPrefix: '已知量 ÷ (1 + 1/4)',
  },
  less: {
    title: '比单位“1”少几分之几',
    knownLabel: '现价（比原价少 1/4）',
    rateText: '对应分率 = 1 - 1/4 = 3/4',
    formulaPrefix: '已知量 ÷ (1 - 1/4)',
  },
};

export default function FractionDivAppsLab() {
  const [scenario, setScenario] = useState<Scenario>('basic');
  const [known, setKnown] = useState<number>(60);

  const info = SCENARIOS[scenario];
  const rateNum = scenario === 'basic' ? 3 : scenario === 'more' ? 5 : 3;
  const rateDen = scenario === 'basic' ? 5 : 4;
  const whole = Math.round((known * rateDen) / rateNum * 100) / 100;

  const maxVal = Math.max(known, whole, 1);
  const knownW = (known / maxVal) * 340;
  const wholeW = (whole / maxVal) * 340;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {(Object.keys(SCENARIOS) as Scenario[]).map((k) => (
          <button
            key={k}
            onClick={() => setScenario(k)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: scenario === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: scenario === k ? '#2563eb' : '#f8fafc',
              color: scenario === k ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {SCENARIOS[k].title}
          </button>
        ))}
      </div>

      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 12, fontSize: 13.5, marginBottom: 14 }}>
        <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>
          {info.knownLabel}：{known}
        </div>
        <input type="range" min={15} max={150} step={15} value={known} onChange={(e) => setKnown(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 460 138" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <text x={20} y={28} fontSize={12.5} fontWeight={700} fill="#1e3a8a">
            未知的单位“1” = ?（反推结果：{whole}）
          </text>
          <rect x={20} y={36} width={wholeW} height={28} rx={6} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={1.5} strokeDasharray="5 3" />
          <text x={20 + wholeW + 8} y={55} fontSize={13} fontWeight={800} fill="#1d4ed8">{whole}</text>

          <text x={20} y={90} fontSize={12.5} fontWeight={700} fill="#065f46">
            {info.knownLabel}（{info.rateText}）
          </text>
          <rect x={20} y={98} width={knownW} height={28} rx={6} fill="#34d399" stroke="#047857" strokeWidth={1.5} />
          <text x={20 + knownW + 8} y={117} fontSize={13} fontWeight={800} fill="#065f46">{known}</text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.7 }}>
        <div><strong>除法反推：</strong>{info.formulaPrefix} = {known} ÷ {rateNum}/{rateDen} = {known} × {rateDen}/{rateNum} = <strong>{whole}</strong></div>
        <div style={{ fontSize: 12.5, color: '#475569' }}><strong>方程验算：</strong>设单位“1”为 x，x × {rateNum}/{rateDen} = {known} → x = {whole} ✓</div>
      </div>
    </div>
  );
}
