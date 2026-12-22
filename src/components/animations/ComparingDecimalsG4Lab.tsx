'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Trophy } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  label: string;
  a: number;
  b: number;
}

const PRESETS: Preset[] = [
  { label: '陷阱题：0.9 vs 0.895', a: 0.9, b: 0.895 },
  { label: '跳远成绩：2.98 vs 3.05', a: 2.98, b: 3.05 },
  { label: '相同位数：4.56 vs 4.58', a: 4.56, b: 4.58 },
];

const DIGIT_LABELS = ['整数位', '.', '十分位', '百分位', '千分位'];

function getDigits(n: number): string[] {
  const s = n.toFixed(3);
  const [intPart, decPart] = s.split('.');
  return [intPart, '.', ...decPart.split('')];
}

export default function ComparingDecimalsG4Lab() {
  const [valA, setValA] = useState(0.9);
  const [valB, setValB] = useState(0.895);
  const [scanStep, setScanStep] = useState(-1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearScanTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearScanTimer(), []);

  const digitsA = getDigits(valA);
  const digitsB = getDigits(valB);

  let winnerIdx = -1;
  for (let i = 0; i < 5; i++) {
    if (digitsA[i] !== digitsB[i]) {
      winnerIdx = i;
      break;
    }
  }

  const currentScan = scanStep >= 0 && scanStep <= winnerIdx ? scanStep : -1;
  const showWinner = scanStep > winnerIdx || (scanStep === winnerIdx && winnerIdx >= 0);

  const resultText = winnerIdx === -1
    ? '两个数相等！'
    : `${Number(digitsA[winnerIdx]) > Number(digitsB[winnerIdx]) ? '🅰️ A' : '🅱️ B'} 在${DIGIT_LABELS[winnerIdx]}胜出！`;

  const handleScan = () => {
    clearScanTimer();
    setScanStep(0);
    let step = 0;
    timerRef.current = setInterval(() => {
      step++;
      if (step > winnerIdx + 1) {
        clearScanTimer();
      } else {
        setScanStep(step);
      }
    }, 550);
  };

  const applyPreset = (p: Preset) => {
    clearScanTimer();
    setValA(p.a);
    setValB(p.b);
    setScanStep(-1);
  };

  // Number line positions
  const minVal = Math.min(valA, valB) - 0.3;
  const maxVal = Math.max(valA, valB) + 0.3;
  const range = maxVal - minVal || 1;
  const posA = ((valA - minVal) / range) * 400 + 50;
  const posB = ((valB - minVal) / range) * 400 + 50;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 700, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数高位 PK 擂台</span>
      </div>

      {/* Preset buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            onClick={() => applyPreset(p)}
            style={{
              padding: '6px 12px', borderRadius: 8, border: '1px solid #93c5fd',
              background: '#eff6ff', color: '#1d4ed8', cursor: 'pointer', fontSize: 13, fontWeight: 600
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13, color: '#374151' }}>
          A = {valA.toFixed(3)}
          <input type="range" min={0} max={10} step={0.001} value={valA}
            onChange={e => { clearScanTimer(); setValA(+e.target.value); setScanStep(-1); }}
            style={{ width: '100%', accentColor: '#3b82f6' }} />
        </label>
        <label style={{ fontSize: 13, color: '#374151' }}>
          B = {valB.toFixed(3)}
          <input type="range" min={0} max={10} step={0.001} value={valB}
            onChange={e => { clearScanTimer(); setValB(+e.target.value); setScanStep(-1); }}
            style={{ width: '100%', accentColor: '#f97316' }} />
        </label>
      </div>

      {/* SVG PK Table + Number Line */}
      <svg viewBox="0 0 500 320" width="100%" style={{ maxHeight: 380, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Title */}
        <text x={250} y={24} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">数位 PK 表</text>

        {/* Column headers */}
        {DIGIT_LABELS.map((lbl, i) => (
          <text key={i} x={60 + i * 95} y={52} textAnchor="middle" fontSize={12} fill="#64748b">{lbl}</text>
        ))}

        {/* Row A */}
        {digitsA.map((d, i) => {
          const x = 60 + i * 95;
          const isScanning = currentScan === i;
          const isWinner = showWinner && winnerIdx === i;
          return (
            <g key={`a${i}`}>
              <rect x={x - 30} y={62} width={60} height={40} rx={6}
                fill={isWinner ? '#bbf7d0' : isScanning ? '#fef08a' : '#dbeafe'}
                stroke={isWinner ? '#16a34a' : isScanning ? '#eab308' : '#93c5fd'}
                strokeWidth={2} />
              <text x={x} y={88} textAnchor="middle" fontSize={20} fontWeight={700} fill="#1e40af">{d}</text>
            </g>
          );
        })}
        <text x={20} y={88} textAnchor="middle" fontSize={13} fontWeight={600} fill="#2563eb">A</text>

        {/* Row B */}
        {digitsB.map((d, i) => {
          const x = 60 + i * 95;
          const isScanning = currentScan === i;
          const isWinner = showWinner && winnerIdx === i;
          return (
            <g key={`b${i}`}>
              <rect x={x - 30} y={112} width={60} height={40} rx={6}
                fill={isWinner ? '#bbf7d0' : isScanning ? '#fef08a' : '#ffedd5'}
                stroke={isWinner ? '#16a34a' : isScanning ? '#eab308' : '#fdba74'}
                strokeWidth={2} />
              <text x={x} y={138} textAnchor="middle" fontSize={20} fontWeight={700} fill="#c2410c">{d}</text>
            </g>
          );
        })}
        <text x={20} y={138} textAnchor="middle" fontSize={13} fontWeight={600} fill="#ea580c">B</text>

        {/* Number line */}
        <line x1={50} y1={240} x2={450} y2={240} stroke="#94a3b8" strokeWidth={2} />
        {/* Ticks */}
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 50 + i * (400 / 6);
          return <line key={i} x1={x} y1={236} x2={x} y2={244} stroke="#94a3b8" strokeWidth={1.5} />;
        })}
        {/* Point A */}
        <circle cx={posA} cy={240} r={8} fill="#3b82f6" />
        <text x={posA} y={225} textAnchor="middle" fontSize={11} fill="#1d4ed8">A:{valA.toFixed(3)}</text>
        {/* Point B */}
        <circle cx={posB} cy={240} r={8} fill="#f97316" />
        <text x={posB} y={258} textAnchor="middle" fontSize={11} fill="#c2410c">B:{valB.toFixed(3)}</text>

        {/* Number line labels */}
        <text x={50} y={275} textAnchor="middle" fontSize={10} fill="#64748b">{minVal.toFixed(1)}</text>
        <text x={450} y={275} textAnchor="middle" fontSize={10} fill="#64748b">{maxVal.toFixed(1)}</text>

        {/* Result */}
        {showWinner && (
          <g>
            <rect x={100} y={285} width={300} height={30} rx={8} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.5} />
            <text x={250} y={305} textAnchor="middle" fontSize={14} fontWeight={700} fill="#166534">{resultText}</text>
          </g>
        )}
      </svg>

      {/* Scan button */}
      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button onClick={handleScan} disabled={scanStep >= 0 && scanStep <= winnerIdx}
          style={{
            padding: '8px 20px', borderRadius: 8, border: 'none',
            background: '#2563eb', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer'
          }}>
          <Trophy size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          逐位 PK！
        </button>
      </div>

      {/* Explanation card */}
      <div className={styles.labBadge} style={{ marginTop: 12, padding: 12, background: '#fefce8', borderRadius: 10, border: '1px solid #fde047' }}>
        <p style={{ margin: 0, fontSize: 13, color: '#854d0e', lineHeight: 1.6 }}>
          <strong>💡 比较方法：</strong>先比整数位，整数位大的数就大；整数位相同则比十分位……依次类推，直到比出大小为止。记住：<em>高位决定胜负！</em>
        </p>
      </div>
    </div>
  );
}