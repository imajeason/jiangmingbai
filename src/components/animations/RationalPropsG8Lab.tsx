'use client';

import React, { useState } from 'react';

export default function RationalPropsG8Lab() {
  // Interactive three-sign rule: sign of fraction, sign of numerator, sign of denominator
  const [fSign, setFSign] = useState<number>(1);
  const [nSign, setNSign] = useState<number>(-1);
  const [dSign, setDSign] = useState<number>(1);

  const net = fSign * nSign * dSign;
  const orig = -1; // -a/b
  const same = net === orig;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          分式变号铁律：分子、分母、分式本身三个符号，同时改【两个】，分式值不变！
        </text>

        {/* Original reference */}
        <rect x={44} y={50} width={220} height={134} rx={12} fill="#eff6ff" stroke="#93c5fd" />
        <text x={154} y={76} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8">原始分式（值为负）</text>
        <text x={110} y={132} textAnchor="middle" fontSize={26} fontWeight={900} fill="#be123c">-</text>
        <text x={164} y={114} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">a</text>
        <line x1={134} y1={124} x2={194} y2={124} stroke="#1e293b" strokeWidth={2.5} />
        <text x={164} y={150} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">b</text>

        <text x={294} y={126} textAnchor="middle" fontSize={26} fontWeight={900} fill={same ? '#16a34a' : '#e11d48'}>
          {same ? '=' : '≠'}
        </text>

        {/* Interactive transformed fraction */}
        <rect x={324} y={50} width={300} height={134} rx={12} fill={same ? '#dcfce7' : '#fff1f2'} stroke={same ? '#16a34a' : '#e11d48'} strokeWidth={2} />
        <text x={474} y={76} textAnchor="middle" fontSize={13} fontWeight={800} fill={same ? '#15803d' : '#be123c'}>
          当前变换结果（{same ? '✓ 相等！' : '✗ 变号了！只改了1个或3个'}）
        </text>
        <text x={412} y={132} textAnchor="middle" fontSize={26} fontWeight={900} fill="#2563eb">{fSign === 1 ? '+' : '-'}</text>
        <text x={474} y={114} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">{nSign === 1 ? '+a' : '-a'}</text>
        <line x1={438} y1={124} x2={510} y2={124} stroke="#1e293b" strokeWidth={2.5} />
        <text x={474} y={150} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">{dSign === 1 ? '+b' : '-b'}</text>

        {/* Bottom tip */}
        <rect x={44} y={202} width={580} height={62} rx={10} fill="#fefce8" stroke="#fde047" />
        <text x={334} y={227} textAnchor="middle" fontSize={13} fontWeight={800} fill="#854d0e">
          基本性质：A/B = (A·C)/(B·C)（C ≠ 0）—— 系数化整时分子分母每一项都要乘 C，别漏项！
        </text>
        <text x={334} y={250} textAnchor="middle" fontSize={12} fontWeight={700} fill="#a16207">
          例如：(0.2x + y)/(0.5x - 1) 分子分母同乘 10 ⇒ (2x + 10y)/(5x - 10)（注意 y 和 1 都要乘 10！）
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button type="button" onClick={() => setFSign((s) => -s)} style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid #2563eb', background: '#eff6ff', color: '#1d4ed8', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          翻转分式前符号 ({fSign === 1 ? '+' : '-'})
        </button>
        <button type="button" onClick={() => setNSign((s) => -s)} style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid #059669', background: '#ecfdf5', color: '#047857', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          翻转分子符号 ({nSign === 1 ? '+' : '-'})
        </button>
        <button type="button" onClick={() => setDSign((s) => -s)} style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid #d97706', background: '#fef3c7', color: '#b45309', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          翻转分母符号 ({dSign === 1 ? '+' : '-'})
        </button>
      </div>
    </div>
  );
}
