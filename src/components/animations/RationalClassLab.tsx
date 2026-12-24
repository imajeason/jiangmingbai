'use client';

import React, { useState } from 'react';

interface NumItem {
  txt: string;
  isRational: boolean;
  isInt: boolean;
  sign: 'pos' | 'zero' | 'neg';
  why: string;
}

const ITEMS: NumItem[] = [
  { txt: '5', isRational: true, isInt: true, sign: 'pos', why: '正整数，属于整数、正有理数、非负数。' },
  { txt: '0', isRational: true, isInt: true, sign: 'zero', why: '整数，既非正也非负；同时属于非负数和非正数！' },
  { txt: '-8', isRational: true, isInt: true, sign: 'neg', why: '负整数，属于整数、负有理数。' },
  { txt: '0.25', isRational: true, isInt: false, sign: 'pos', why: '有限小数可化为 1/4，属于正分数、正有理数。' },
  { txt: '-2/3', isRational: true, isInt: false, sign: 'neg', why: '负分数，属于分数、负有理数。' },
  { txt: '0.333…', isRational: true, isInt: false, sign: 'pos', why: '无限循环小数 = 1/3，是有理数（正分数）！' },
  { txt: 'π', isRational: false, isInt: false, sign: 'pos', why: '无限不循环小数，不是有理数（它是无理数）！' },
];

type Bucket = 'all' | 'int' | 'frac' | 'nonneg' | 'nonpos' | 'irrational';

const BUCKET_LABELS: Record<Bucket, string> = {
  all: '全部示例',
  int: '整数',
  frac: '分数（含有限/循环小数）',
  nonneg: '非负数（正数 + 0）',
  nonpos: '非正数（负数 + 0）',
  irrational: '不是有理数',
};

export default function RationalClassLab() {
  const [bucket, setBucket] = useState<Bucket>('all');
  const [selected, setSelected] = useState<number>(6);

  const match = (x: NumItem) => {
    if (bucket === 'all') return true;
    if (bucket === 'int') return x.isRational && x.isInt;
    if (bucket === 'frac') return x.isRational && !x.isInt;
    if (bucket === 'nonneg') return x.isRational && (x.sign === 'pos' || x.sign === 'zero');
    if (bucket === 'nonpos') return x.isRational && (x.sign === 'neg' || x.sign === 'zero');
    return !x.isRational;
  };

  const cur = ITEMS[selected];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {(Object.keys(BUCKET_LABELS) as Bucket[]).map((k) => (
          <button
            key={k}
            onClick={() => setBucket(k)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: bucket === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: bucket === k ? '#2563eb' : '#f8fafc',
              color: bucket === k ? '#fff' : '#0f172a',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {BUCKET_LABELS[k]}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(92px, 1fr))', gap: 10, marginBottom: 14 }}>
        {ITEMS.map((item, i) => {
          const hit = match(item);
          const sel = selected === i;
          return (
            <button
              key={item.txt}
              onClick={() => setSelected(i)}
              style={{
                padding: '12px 8px',
                borderRadius: 12,
                border: sel ? '2.5px solid #0f172a' : hit ? '1.5px solid #2563eb' : '1px solid #e2e8f0',
                background: hit ? (item.isRational ? '#dbeafe' : '#fee2e2') : '#f8fafc',
                color: hit ? (item.isRational ? '#1e3a8a' : '#991b1b') : '#94a3b8',
                fontSize: 16,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {item.txt}
            </button>
          );
        })}
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: cur.isRational ? '#eff6ff' : '#fef2f2', color: cur.isRational ? '#1e3a8a' : '#991b1b', fontSize: 13.5 }}>
        <strong>{cur.txt} 的分类卡片：</strong>{cur.why}
      </div>
    </div>
  );
}
