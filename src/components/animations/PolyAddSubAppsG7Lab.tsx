'use client';

import React, { useState } from 'react';

export default function PolyAddSubAppsG7Lab() {
  const [tab, setTab] = useState<'calendar' | 'digits'>('calendar');
  const [centerDay, setCenterDay] = useState<number>(15);
  const [a, setA] = useState<number>(7);
  const [b, setB] = useState<number>(3);

  // Calendar cross: center x, up x-7, down x+7, left x-1, right x+1
  const crossDays = new Set([centerDay, centerDay - 7, centerDay + 7, centerDay - 1, centerDay + 1]);
  const crossSum = 5 * centerDay;

  // Two-digit swap
  const num1 = 10 * a + b;
  const num2 = 10 * b + a;
  const sumDigits = num1 + num2;
  const diffDigits = num1 - num2;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => setTab('calendar')}
          style={{ padding: '6px 14px', borderRadius: 999, border: tab === 'calendar' ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: tab === 'calendar' ? '#2563eb' : '#f8fafc', color: tab === 'calendar' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          模型一：日历十字框（5x 规律）
        </button>
        <button
          onClick={() => setTab('digits')}
          style={{ padding: '6px 14px', borderRadius: 999, border: tab === 'digits' ? '1.5px solid #059669' : '1px solid #cbd5e1', background: tab === 'digits' ? '#059669' : '#f8fafc', color: tab === 'digits' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          模型二：两位数对调（11 与 9 的倍数）
        </button>
      </div>

      {tab === 'calendar' ? (
        <>
          <div style={{ fontSize: 13, color: '#475569', marginBottom: 8 }}>点击中间任意日期（第 2–4 行、第 2–6 列）移动十字框：</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, maxWidth: 340, margin: '0 auto 12px' }}>
            {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
              const row = Math.floor((day - 1) / 7);
              const col = (day - 1) % 7;
              const clickable = row >= 1 && row <= 2 && col >= 1 && col <= 5;
              const isCenter = day === centerDay;
              const inCross = crossDays.has(day);
              return (
                <button
                  key={day}
                  disabled={!clickable}
                  onClick={() => clickable && setCenterDay(day)}
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: isCenter ? '2px solid #1d4ed8' : inCross ? '1.5px solid #60a5fa' : '1px solid #e2e8f0',
                    background: isCenter ? '#2563eb' : inCross ? '#dbeafe' : '#f8fafc',
                    color: isCenter ? '#fff' : inCross ? '#1e3a8a' : '#64748b',
                    fontSize: 13,
                    fontWeight: inCross ? 800 : 500,
                    cursor: clickable ? 'pointer' : 'default',
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
            <strong>整式化简：</strong>(x-7) + (x+7) + (x-1) + (x+1) + x = <strong>5x</strong> = 5 × {centerDay} = <strong>{crossSum}</strong>（永远是中间数的 5 倍！）
          </div>
        </>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 12 }}>
            <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>十位数字 a = {a}</div>
              <input type="range" min={1} max={9} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
            <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>个位数字 b = {b}</div>
              <input type="range" min={1} max={9} value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
            <div style={{ background: '#ecfdf5', borderRadius: 10, padding: 12, color: '#065f46', fontSize: 13.5 }}>
              <strong>相加：</strong>{num1} + {num2} = <strong>{sumDigits}</strong> = 11 × ({a}+{b})（必被 11 整除！）
            </div>
            <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, color: '#1e3a8a', fontSize: 13.5 }}>
              <strong>相减：</strong>{num1} - {num2} = <strong>{diffDigits}</strong> = 9 × ({a}-{b})（必被 9 整除！）
            </div>
          </div>
        </>
      )}
    </div>
  );
}
