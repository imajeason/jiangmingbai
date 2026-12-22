'use client';

import React, { useState } from 'react';
import { Sparkles, Calculator } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function TwoDigitMulLab() {
  const [a, setA] = useState(14);
  const [b, setB] = useState(12);

  const aT = Math.floor(a / 10) * 10;
  const aO = a % 10;
  const bT = Math.floor(b / 10) * 10;
  const bO = b % 10;
  const p1 = aT * bT, p2 = aO * bT, p3 = aT * bO, p4 = aO * bO;
  const total = p1 + p2 + p3 + p4;

  const presets = [
    { label: '14×12', a: 14, b: 12 },
    { label: '23×14', a: 23, b: 14 },
    { label: '32×15', a: 32, b: 15 },
  ];

  const sW = 180, sH = 160;
  const rT = Math.round((bT / b) * sH);
  const rB = sH - rT;
  const cT = Math.round((aT / a) * sW);
  const cR = sW - cT;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 820, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>两位数乘法面积拆分实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {presets.map((p) => (
          <button key={p.label} onClick={() => { setA(p.a); setB(p.b); }}
            className={styles.labBadge}
            style={{ padding: '6px 14px', borderRadius: 8, border: '2px solid #93c5fd', background: '#eff6ff', cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 24, marginBottom: 14, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <label style={{ fontWeight: 600, color: '#374151' }}>因数 A = {a}</label>
          <input type="range" min={11} max={35} value={a} onChange={(e) => setA(+e.target.value)}
            style={{ width: '100%', accentColor: '#2563eb' }} />
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <label style={{ fontWeight: 600, color: '#374151' }}>因数 B = {b}</label>
          <input type="range" min={11} max={25} value={b} onChange={(e) => setB(+e.target.value)}
            style={{ width: '100%', accentColor: '#f59e0b' }} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
        {/* Area Model */}
        <svg viewBox="0 0 300 240" width="100%" style={{ maxWidth: 380, maxHeight: 300 }} role="img" aria-label="面积模型">
          <text x={150} y={16} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">{a} × {b} = ?</text>
          {/* Top labels */}
          <text x={20 + cT / 2} y={38} textAnchor="middle" fontSize={13} fontWeight={600} fill="#2563eb">{aT}</text>
          <text x={20 + cT + cR / 2} y={38} textAnchor="middle" fontSize={13} fontWeight={600} fill="#7c3aed">{aO}</text>
          {/* Left labels */}
          <text x={14} y={50 + rT / 2} textAnchor="middle" fontSize={13} fontWeight={600} fill="#f59e0b">{bT}</text>
          <text x={14} y={50 + rT + rB / 2} textAnchor="middle" fontSize={13} fontWeight={600} fill="#dc2626">{bO}</text>
          {/* Rectangles */}
          <rect x={20} y={48} width={cT} height={rT} fill="#bfdbfe" stroke="#2563eb" strokeWidth={2} rx={3} />
          <rect x={20 + cT} y={48} width={cR} height={rT} fill="#fed7aa" stroke="#ea580c" strokeWidth={2} rx={3} />
          <rect x={20} y={48 + rT} width={cT} height={rB} fill="#fde68a" stroke="#ca8a04" strokeWidth={2} rx={3} />
          <rect x={20 + cT} y={48 + rT} width={cR} height={rB} fill="#fecaca" stroke="#dc2626" strokeWidth={2} rx={3} />
          {/* Area values */}
          <text x={20 + cT / 2} y={48 + rT / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">{p1}</text>
          <text x={20 + cT + cR / 2} y={48 + rT / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#c2410c">{p2}</text>
          <text x={20 + cT / 2} y={48 + rT + rB / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#a16207">{p3}</text>
          <text x={20 + cT + cR / 2} y={48 + rT + rB / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b91c1c">{p4}</text>
          {/* Bottom sum */}
          <text x={150} y={230} textAnchor="middle" fontSize={14} fontWeight={700} fill="#16a34a">
            {p1} + {p2} + {p3} + {p4} = {total}
          </text>
        </svg>

        {/* Vertical Calculation */}
        <svg viewBox="0 0 220 260" width="100%" style={{ maxWidth: 280, maxHeight: 320 }} role="img" aria-label="竖式计算">
          <text x={110} y={18} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">竖式分步计算</text>
          {/* First number */}
          <text x={160} y={50} textAnchor="end" fontSize={20} fontWeight={700} fill="#1f2937">{a}</text>
          {/* Second number */}
          <text x={160} y={80} textAnchor="end" fontSize={20} fontWeight={700} fill="#1f2937">{b}</text>
          <line x1={80} y1={88} x2={175} y2={88} stroke="#374151" strokeWidth={2} />

          {/* Step 1: a * bO (ones) */}
          <text x={160} y={112} textAnchor="end" fontSize={16} fontWeight={600} fill="#2563eb">{a}×{bO}={a * bO}</text>
          <text x={160} y={134} textAnchor="end" fontSize={18} fontWeight={700} fill="#2563eb">{a * bO}</text>

          {/* Step 2: a * (bTensDigit) shifted left (with trailing 0 shown separately) */}
          <text x={160} y={160} textAnchor="end" fontSize={14} fontWeight={600} fill="#ea580c">{a}×{bT}={a * bT}</text>
          <text x={148} y={182} textAnchor="end" fontSize={18} fontWeight={700} fill="#ea580c">{a * Math.floor(b / 10)}</text>
          <text x={150} y={182} textAnchor="start" fontSize={18} fontWeight={700} fill="#fb923c" opacity={0.85}>0</text>

          <line x1={80} y1={192} x2={175} y2={192} stroke="#374151" strokeWidth={2} />

          {/* Final sum */}
          <text x={160} y={218} textAnchor="end" fontSize={20} fontWeight={700} fill="#16a34a">{total}</text>

          {/* Verification note */}
          <rect x={30} y={232} width={170} height={22} rx={6} fill="#f0fdf4" stroke="#86efac" strokeWidth={1} />
          <text x={115} y={248} textAnchor="middle" fontSize={12} fontWeight={600} fill="#166534">✓ 验证：{a}×{b} = {total}</text>
        </svg>
      </div>

      {/* Explanation card */}
      <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: '#f0f9ff', border: '2px solid #bae6fd' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <Calculator size={16} color="#0369a1" />
          <span style={{ fontWeight: 700, fontSize: 14, color: '#0c4a6e' }}>算理说明</span>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: '#155e75', lineHeight: 1.7 }}>
          把 {a} 拆成 {aT}+{aO}，把 {b} 拆成 {bT}+{bO}。<br />
          面积模型将乘法分成 4 块：{aT}×{bT}={p1}、{aO}×{bT}={p2}、{aT}×{bO}={p3}、{aO}×{bO}={p4}。<br />
          竖式中第二步 {a}×{Math.floor(b / 10)}={a * Math.floor(b / 10)}，因为十位上的 {Math.floor(b / 10)} 表示 {bT}，所以结果末位对齐十位（相当于末尾添 0），即 {a * bT}。<br />
          最终：{a * bO} + {a * bT} = <strong style={{ color: '#16a34a' }}>{total}</strong>，与面积模型总和一致！
        </p>
      </div>
    </div>
  );
}