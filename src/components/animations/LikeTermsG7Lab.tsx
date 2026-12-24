'use client';

import React, { useState } from 'react';

interface Pair {
  a: string;
  b: string;
  yes: boolean;
  reason: string;
}

const PAIRS: Pair[] = [
  { a: '3x²y', b: '-5yx²', yes: true, reason: '字母都是 x, y，x 都是 2 次、y 都是 1 次；系数和顺序无关 → 是同类项！' },
  { a: '2a²b', b: '2ab²', yes: false, reason: '虽然字母相同，但相同字母的指数不同（a²b vs ab²）→ 不是同类项！' },
  { a: '-7', b: '0.5', yes: true, reason: '所有常数项都是同类项！' },
  { a: '4x', b: '4xy', yes: false, reason: '所含字母不同（右边多了 y）→ 不是同类项！' },
  { a: 'πa³', b: '-2a³', yes: true, reason: 'π 是常数不是字母，两者字母部分都是 a³ → 是同类项！' },
];

export default function LikeTermsG7Lab() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>
        同类项“认亲大会”：牢记「两相同、两无关」，判断每对是不是同类项！
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {PAIRS.map((p, i) => {
          const picked = answers[i];
          const answered = picked !== undefined;
          const ok = answered && picked === p.yes;
          return (
            <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 12px', background: '#f8fafc' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>
                  {p.a} <span style={{ color: '#64748b', fontWeight: 400 }}>与</span> {p.b}
                </span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => setAnswers((prev) => ({ ...prev, [i]: true }))}
                    style={{ padding: '4px 12px', borderRadius: 8, border: picked === true ? '1.5px solid #059669' : '1px solid #cbd5e1', background: picked === true ? '#dcfce7' : '#fff', color: '#065f46', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
                  >
                    是同类项
                  </button>
                  <button
                    onClick={() => setAnswers((prev) => ({ ...prev, [i]: false }))}
                    style={{ padding: '4px 12px', borderRadius: 8, border: picked === false ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: picked === false ? '#fee2e2' : '#fff', color: '#991b1b', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
                  >
                    不是
                  </button>
                </div>
              </div>
              {answered && (
                <div style={{ marginTop: 6, fontSize: 12.5, color: ok ? '#166534' : '#991b1b' }}>
                  {ok ? '判断正确！' : '再仔细看看：'}{p.reason}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
