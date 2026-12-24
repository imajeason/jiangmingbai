'use client';

import React, { useState } from 'react';

interface Card {
  expr: string;
  val: number;
  bucket: 'pos' | 'zero' | 'neg';
  note: string;
}

const CARDS: Card[] = [
  { expr: '+7', val: 7, bucket: 'pos', note: '大于 0，正号可省略。' },
  { expr: '0', val: 0, bucket: 'zero', note: '0 既不是正数，也不是负数！' },
  { expr: '-3.5', val: -3.5, bucket: 'neg', note: '在正数前加负号，小于 0。' },
  { expr: '-(-4)', val: 4, bucket: 'pos', note: '陷阱！负负得正，化简后是 +4，是正数！' },
  { expr: '-(+2/3)', val: -0.67, bucket: 'neg', note: '化简后是 -2/3，是负数。' },
  { expr: '-0', val: 0, bucket: 'zero', note: '陷阱！-0 还是 0，既不是正数也不是负数！' },
];

export default function PosNegNumbersG7Lab() {
  const [aVal, setAVal] = useState<number>(-3);
  const [selected, setSelected] = useState<number>(3);

  const negA = -aVal;
  const negAType = negA > 0 ? '正数（>0）' : negA < 0 ? '负数（<0）' : '0（非正非负）';
  const cur = CARDS[selected];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
        辨析一：点击卡片，揪出伪装的“带负号正数”！
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {CARDS.map((c, i) => {
          const active = selected === i;
          const color = c.bucket === 'pos' ? '#1d4ed8' : c.bucket === 'neg' ? '#dc2626' : '#475569';
          const bg = c.bucket === 'pos' ? '#dbeafe' : c.bucket === 'neg' ? '#fee2e2' : '#f1f5f9';
          return (
            <button
              key={c.expr}
              onClick={() => setSelected(i)}
              style={{
                padding: '7px 14px',
                borderRadius: 10,
                border: active ? `2px solid ${color}` : '1px solid #cbd5e1',
                background: active ? bg : '#f8fafc',
                color,
                fontSize: 14,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {c.expr}
            </button>
          );
        })}
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 13.5, color: '#0f172a', marginBottom: 16 }}>
        <strong>{cur.expr}</strong> → 属于 <strong>{cur.bucket === 'pos' ? '正数' : cur.bucket === 'neg' ? '负数' : '0（分界点）'}</strong>：{cur.note}
      </div>

      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
        辨析二：初中头号易错题——“-a 一定是负数吗？”（拖动 a 的值亲自验证！）
      </div>
      <label style={{ display: 'block', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 12, fontSize: 13.5 }}>
        <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 6 }}>
          当 a = {aVal} 时，-a = {negA > 0 ? `+${negA}` : negA} → 它是 <span style={{ color: negA > 0 ? '#047857' : negA < 0 ? '#dc2626' : '#475569' }}>{negAType}</span>
        </div>
        <input type="range" min={-8} max={8} value={aVal} onChange={(e) => setAVal(Number(e.target.value))} style={{ width: '100%' }} />
      </label>
    </div>
  );
}
