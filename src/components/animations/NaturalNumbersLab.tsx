'use client';

import React, { useState } from 'react';

type FilterMode = 'all' | 'even' | 'odd' | 'prime' | 'composite';

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

const MODE_INFO: Record<FilterMode, { label: string; desc: string; color: string; bg: string }> = {
  all: {
    label: '全部自然数',
    desc: '0, 1, 2, 3, ... 都是自然数。0 是最小的自然数，没有最大的自然数！',
    color: '#1d4ed8',
    bg: '#dbeafe',
  },
  even: {
    label: '偶数（2的倍数）',
    desc: '0, 2, 4, 6, ... 都能被 2 整除，0 也是偶数。',
    color: '#047857',
    bg: '#d1fae5',
  },
  odd: {
    label: '奇数',
    desc: '1, 3, 5, 7, ... 除以 2 都余 1。自然数不是奇数就是偶数！',
    color: '#b45309',
    bg: '#fef3c7',
  },
  prime: {
    label: '质数（非零）',
    desc: '只有 1 和它本身两个因数的非零自然数：2, 3, 5, 7, 11, 13, 17, 19...（2 是唯一的偶质数）',
    color: '#6d28d9',
    bg: '#ede9fe',
  },
  composite: {
    label: '合数（非零）',
    desc: '除了 1 和它本身，还有别的因数的非零自然数。注意：0 和 1 既不是质数也不是合数！',
    color: '#be123c',
    bg: '#ffe4e6',
  },
};

export default function NaturalNumbersLab() {
  const [mode, setMode] = useState<FilterMode>('all');
  const [selected, setSelected] = useState<number>(0);

  const nums = Array.from({ length: 25 }, (_, i) => i);

  const matches = (n: number): boolean => {
    if (mode === 'all') return true;
    if (mode === 'even') return n % 2 === 0;
    if (mode === 'odd') return n % 2 === 1;
    if (mode === 'prime') return isPrime(n);
    return n >= 2 && !isPrime(n);
  };

  const describe = (n: number): string => {
    if (n === 0) return '0 是最小的自然数、偶数，但在研究因数与倍数时通常不包含 0；它既不是质数也不是合数。';
    if (n === 1) return '1 是最小的正整数（非零自然数）、奇数；它只有一个因数（1），既不是质数也不是合数！';
    const parity = n % 2 === 0 ? '偶数' : '奇数';
    const pType = isPrime(n) ? '质数' : '合数';
    const factors: number[] = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) factors.push(i);
    return `${n} 是自然数、${parity}、${pType}。它的全部因数有：${factors.join(', ')}。相邻自然数是 ${n - 1} 和 ${n + 1}。`;
  };

  const info = MODE_INFO[mode];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {(Object.keys(MODE_INFO) as FilterMode[]).map((k) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: mode === k ? `1.5px solid ${MODE_INFO[k].color}` : '1px solid #cbd5e1',
              background: mode === k ? MODE_INFO[k].bg : '#f8fafc',
              color: mode === k ? MODE_INFO[k].color : '#334155',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {MODE_INFO[k].label}
          </button>
        ))}
      </div>

      {/* Number line strip 0..24 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(46px, 1fr))', gap: 8 }}>
        {nums.map((n) => {
          const hit = matches(n);
          const isSel = selected === n;
          return (
            <button
              key={n}
              onClick={() => setSelected(n)}
              style={{
                height: 44,
                borderRadius: 10,
                border: isSel ? '2.5px solid #0f172a' : hit ? `1.5px solid ${info.color}` : '1px solid #e2e8f0',
                background: hit ? info.bg : '#f8fafc',
                color: hit ? info.color : '#94a3b8',
                fontSize: 16,
                fontWeight: hit ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {n}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 10, fontSize: 12, color: '#64748b', textAlign: 'right' }}>
        → 25, 26, 27, ... 无限向右延伸（没有最大的自然数）
      </div>

      <div style={{ marginTop: 12, padding: '12px 14px', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 13.5, color: '#0f172a' }}>
        <div><strong>当前分类：</strong>{info.desc}</div>
        <div style={{ marginTop: 6, color: '#1e3a8a' }}>
          <strong>点击数字 {selected} 的身份卡片：</strong>{describe(selected)}
        </div>
      </div>
    </div>
  );
}
