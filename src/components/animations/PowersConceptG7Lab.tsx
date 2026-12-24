'use client';

import React, { useState } from 'react';

export default function PowersConceptG7Lab() {
  const [base, setBase] = useState<number>(2);
  const [exp, setExp] = useState<number>(4);

  const parenVal = Math.pow(-base, exp);
  const noParenVal = -Math.pow(base, exp);
  const factorsParen = Array.from({ length: exp }, () => `(-${base})`).join(' × ');
  const factorsNoParen = `-(${Array.from({ length: exp }, () => `${base}`).join(' × ')})`;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>底数数字：{base}</div>
          <input type="range" min={1} max={5} value={base} onChange={(e) => setBase(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>指数 n = {exp}（{exp % 2 === 0 ? '偶数' : '奇数'}）</div>
          <input type="range" min={1} max={5} value={exp} onChange={(e) => setExp(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={{ background: '#eff6ff', border: '1.5px solid #93c5fd', borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#1d4ed8', marginBottom: 4 }}>有括号：底数是 -{base}</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#1e3a8a' }}>
            (-{base})<sup>{exp}</sup> = {parenVal > 0 ? `+${parenVal}` : parenVal}
          </div>
          <div style={{ fontSize: 12.5, color: '#334155', marginTop: 6 }}>展开：{factorsParen}</div>
        </div>

        <div style={{ background: '#fef2f2', border: '1.5px solid #fca5a5', borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#b91c1c', marginBottom: 4 }}>无括号：底数是 {base}（负号在外面！）</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#991b1b' }}>
            -{base}<sup>{exp}</sup> = {noParenVal}
          </div>
          <div style={{ fontSize: 12.5, color: '#334155', marginTop: 6 }}>展开：{factorsNoParen}</div>
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: exp % 2 === 0 ? '#fef3c7' : '#ecfdf5', color: exp % 2 === 0 ? '#92400e' : '#065f46', fontSize: 13.5 }}>
        {exp % 2 === 0
          ? `⚠ 指数 ${exp} 是偶数时，(-${base})^${exp} = +${Math.abs(parenVal)}，而 -${base}^${exp} = ${noParenVal}，两者互为相反数！`
          : `指数 ${exp} 是奇数时，两者结果恰好都是 ${parenVal}，但表示的意义完全不同！`}
      </div>
    </div>
  );
}
