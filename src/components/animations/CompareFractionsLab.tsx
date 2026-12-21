'use client';
import React, { useState } from 'react';
import styles from '@/styles/animations.module.css';

export default function CompareFractionsLab() {
  const [mode, setMode] = useState<1 | 2>(1);
  const [d1, setD1] = useState(2);
  const [d2, setD2] = useState(4);
  const [d, setD] = useState(6);
  const [n1, setN1] = useState(3);
  const [n2, setN2] = useState(5);

  const slicePath = (cx: number, cy: number, r: number, i: number, total: number) => {
    const sa = (i / total) * Math.PI * 2 - Math.PI / 2;
    const ea = ((i + 1) / total) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + r * Math.cos(sa), y1 = cy + r * Math.sin(sa);
    const x2 = cx + r * Math.cos(ea), y2 = cy + r * Math.sin(ea);
    return `M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 0,1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`;
  };

  const drawCircle = (cx: number, cy: number, r: number, total: number, fill: number) => {
    if (fill === 0) return null;
    if (fill >= total) return <circle cx={cx} cy={cy} r={r} fill="#fbbf24" stroke="#92400e" strokeWidth="2.5" />;
    const paths = [];
    for (let i = 0; i < fill; i++) {
      paths.push(<path key={i} d={slicePath(cx, cy, r, i, total)} fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />);
    }
    return paths;
  };

  const drawPizza = (cx: number, cy: number, r: number, total: number, fill: number) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fff7ed" stroke="#d1d5db" strokeWidth="2" />
      {drawCircle(cx, cy, r, total, fill)}
      {fill < total && Array.from({ length: total }, (_, i) => (
        <path key={`e${i}`} d={slicePath(cx, cy, r, i, total)} fill="none" stroke="#94a3b8" strokeWidth="1.3" />
      ))}
    </g>
  );

  const R = 70;
  let numL: number, denL: number, numR: number, denR: number;
  if (mode === 1) { numL = 1; denL = d1; numR = 1; denR = d2; }
  else { numL = n1; denL = d; numR = n2; denR = d; }

  const cmp = numL / denL > numR / denR ? '>' : numL / denL < numR / denR ? '<' : '=';
  const cmpColor = cmp === '=' ? '#6b7280' : '#16a34a';

  const presets: { label: string; fn: () => void }[] = [
    { label: '1/2 vs 1/4', fn: () => { setMode(1); setD1(2); setD2(4); } },
    { label: '1/3 vs 1/6', fn: () => { setMode(1); setD1(3); setD2(6); } },
    { label: '3/5 vs 2/5', fn: () => { setMode(2); setD(5); setN1(3); setN2(2); } },
    { label: '5/8 vs 3/8', fn: () => { setMode(2); setD(8); setN1(5); setN2(3); } },
  ];

  const motto = mode === 1
    ? '🍕 分子都是1时，分母越大 → 切得越碎 → 每块越小！'
    : '🎂 分母相同时，分子越大 → 取的份数越多 → 分数越大！';

  const btnS: React.CSSProperties = { padding: '6px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600 };
  const activeBtn: React.CSSProperties = { ...btnS, background: '#3b82f6', color: '#fff' };
  const normalBtn: React.CSSProperties = { ...btnS, background: '#e5e7eb', color: '#374151' };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontSize: 20, fontWeight: 700 }}>🔢 简单的分数大小比较</span>
      </div>
      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" style={{ width: '100%', background: '#f8fafc', borderRadius: 12 }}>
          {/* Left pizza */}
          {drawPizza(190, 160, R, denL, numL)}
          <text x={190} y={265} textAnchor="middle" fontSize={22} fontWeight={700} fill="#1e40af">
            {numL}/{denL}
          </text>

          {/* Right pizza */}
          {drawPizza(530, 160, R, denR, numR)}
          <text x={530} y={265} textAnchor="middle" fontSize={22} fontWeight={700} fill="#9a3412">
            {numR}/{denR}
          </text>

          {/* Comparison symbol */}
          <text x={360} y={175} textAnchor="middle" fontSize={56} fontWeight={900} fill={cmpColor}>
            {cmp}
          </text>

          {/* Motto bar */}
          <rect x={40} y={320} width={640} height={60} rx={12} fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
          <text x={360} y={358} textAnchor="middle" fontSize={17} fontWeight={700} fill="#92400e">
            {motto}
          </text>
        </svg>

        {/* Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '12px 0' }}>
          <button style={mode === 1 ? activeBtn : normalBtn} onClick={() => setMode(1)}>模式1：比分子=1</button>
          <button style={mode === 2 ? activeBtn : normalBtn} onClick={() => setMode(2)}>模式2：比分母同</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingBottom: 12 }}>
          {presets.map((p, i) => (
            <button key={i} style={normalBtn} onClick={p.fn}>{p.label}</button>
          ))}
        </div>
        {mode === 1 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingBottom: 12 }}>
            {[2, 3, 4, 6, 8].map(v => (
              <button key={`d1${v}`} style={d1 === v ? activeBtn : normalBtn} onClick={() => setD1(v)}>左分母{v}</button>
            ))}
            {[2, 3, 4, 6, 8].map(v => (
              <button key={`d2${v}`} style={d2 === v ? activeBtn : normalBtn} onClick={() => setD2(v)}>右分母{v}</button>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingBottom: 12 }}>
            {[4, 5, 6, 8].map(v => (
              <button key={`d${v}`} style={d === v ? activeBtn : normalBtn} onClick={() => { setD(v); if (n1 > v) setN1(v); if (n2 > v) setN2(v); }}>分母{v}</button>
            ))}
            {Array.from({ length: d - 1 }, (_, i) => i + 1).map(v => (
              <button key={`n1${v}`} style={n1 === v ? activeBtn : normalBtn} onClick={() => setN1(v)}>左分子{v}</button>
            ))}
            {Array.from({ length: d - 1 }, (_, i) => i + 1).map(v => (
              <button key={`n2${v}`} style={n2 === v ? activeBtn : normalBtn} onClick={() => setN2(v)}>右分子{v}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}