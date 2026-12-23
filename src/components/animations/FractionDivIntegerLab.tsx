'use client';

import React, { useState } from 'react';

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export default function FractionDivIntegerLab() {
  const [num, setNum] = useState<number>(4);
  const [den, setDen] = useState<number>(5);
  const [divisor, setDivisor] = useState<number>(3);

  const resNum = num;
  const resDen = den * divisor;
  const g = gcd(resNum, resDen);
  const simpNum = resNum / g;
  const simpDen = resDen / g;
  const divisible = num % divisor === 0;

  const boxW = 360;
  const boxH = 120;
  const padX = 20;
  const padY = 24;
  const colW = boxW / den;
  const rowH = boxH / divisor;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>原分数分子：{num}</div>
          <input type="range" min={1} max={Math.max(1, den - 1)} value={Math.min(num, den - 1)} onChange={(e) => setNum(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>原分数分母：{den}</div>
          <input
            type="range"
            min={3}
            max={8}
            value={den}
            onChange={(e) => {
              const nd = Number(e.target.value);
              setDen(nd);
              if (num >= nd) setNum(nd - 1);
            }}
            style={{ width: '100%' }}
          />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>平均分成：{divisor} 份（÷ {divisor}）</div>
          <input type="range" min={2} max={5} value={divisor} onChange={(e) => setDivisor(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        <svg viewBox="0 0 400 165" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Base whole rectangle */}
          {Array.from({ length: den }).map((_, c) =>
            Array.from({ length: divisor }).map((__, r) => {
              const inOrig = c < num;
              const inOneShare = inOrig && r === 0;
              return (
                <rect
                  key={`${c}-${r}`}
                  x={padX + c * colW}
                  y={padY + r * rowH}
                  width={colW}
                  height={rowH}
                  fill={inOneShare ? '#10b981' : inOrig ? '#bfdbfe' : '#f1f5f9'}
                  stroke="#334155"
                  strokeWidth={1}
                />
              );
            })
          )}
          <rect x={padX} y={padY} width={boxW} height={boxH} fill="none" stroke="#0f172a" strokeWidth={2} />
          <text x={200} y={16} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e3a8a">
            涂色区域 = 原分数 {num}/{den}；再横切 {divisor} 份，绿色 = 其中 1 份
          </text>
          <text x={200} y={160} textAnchor="middle" fontSize={12} fill="#065f46" fontWeight={700}>
            整张纸共分成 {den} × {divisor} = {resDen} 小格，绿色占 {num} 格 = {num}/{resDen}
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.7 }}>
        <div>
          <strong>通用算法（变除为乘）：</strong>
          {num}/{den} ÷ {divisor} = {num}/{den} × 1/{divisor} = <strong>{resNum}/{resDen}</strong>
          {g > 1 && <> → 约分 = <strong>{simpDen === 1 ? simpNum : `${simpNum}/${simpDen}`}</strong></>}
        </div>
        <div style={{ fontSize: 12.5, color: divisible ? '#047857' : '#b45309' }}>
          {divisible
            ? `分子 ${num} 正好能被 ${divisor} 整除，也可以直接算 (${num}÷${divisor})/${den} = ${num / divisor}/${den}！`
            : `分子 ${num} 不能被 ${divisor} 整除，用“乘以倒数 1/${divisor}”最稳妥！`}
        </div>
      </div>
    </div>
  );
}
