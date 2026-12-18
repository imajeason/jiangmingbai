'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'sum' | 'left' | 'right';

const PRESETS: { label: string; a: number; b: number }[] = [
  { label: '12+8', a: 12, b: 8 },
  { label: '15+20', a: 15, b: 20 },
  { label: '25+30', a: 25, b: 30 },
  { label: '10+10', a: 10, b: 10 },
];

const MODE_LABELS: Record<Mode, string> = {
  sum: '求整体（加法）',
  left: '求左部分（减法）',
  right: '求右部分（减法）',
};

export default function AddSubRelationsLab() {
  const [mode, setMode] = useState<Mode>('sum');
  const [a, setA] = useState(12);
  const [b, setB] = useState(8);
  const [showVerify, setShowVerify] = useState(false);

  const sum = a + b;
  const maxVal = 40;
  const barMaxWidth = 560;
  const unitW = barMaxWidth / (maxVal * 2);

  const reset = () => {
    setA(12);
    setB(8);
    setMode('sum');
    setShowVerify(false);
  };

  const applyPreset = (p: { a: number; b: number }) => {
    setA(p.a);
    setB(p.b);
    setShowVerify(false);
  };

  /* ── bar geometry helpers ── */
  const barY = 100;
  const barH = 52;
  const startX = 80;

  const aW = a * unitW;
  const bW = b * unitW;
  const sumW = sum * unitW;

  /* ── render mode-specific SVG content ── */
  const renderBars = () => {
    if (mode === 'sum') {
      return (
        <g>
          {/* label row */}
          <text x={startX} y={barY - 12} fill="#475569" fontSize={15} fontWeight={600}>
            加数 a = {a}
          </text>
          <text x={startX + aW + 8} y={barY - 12} fill="#16a34a" fontSize={15} fontWeight={600}>
            加数 b = {b}
          </text>

          {/* blue bar a */}
          <rect x={startX} y={barY} width={aW} height={barH} rx={8} fill="#3b82f6" />
          <text
            x={startX + aW / 2}
            y={barY + barH / 2 + 6}
            textAnchor="middle"
            fill="#fff"
            fontSize={18}
            fontWeight={700}
          >
            {a}
          </text>

          {/* green bar b */}
          <rect x={startX + aW} y={barY} width={bW} height={barH} rx={8} fill="#22c55e" />
          <text
            x={startX + aW + bW / 2}
            y={barY + barH / 2 + 6}
            textAnchor="middle"
            fill="#fff"
            fontSize={18}
            fontWeight={700}
          >
            {b}
          </text>

          {/* combined bracket */}
          <line x1={startX} y1={barY + barH + 14} x2={startX + sumW} y2={barY + barH + 14} stroke="#f59e0b" strokeWidth={3} />
          <line x1={startX} y1={barY + barH + 8} x2={startX} y2={barY + barH + 20} stroke="#f59e0b" strokeWidth={3} />
          <line x1={startX + sumW} y1={barY + barH + 8} x2={startX + sumW} y2={barY + barH + 20} stroke="#f59e0b" strokeWidth={3} />

          {/* formula */}
          <text x={360} y={barY + barH + 48} textAnchor="middle" fill="#1e293b" fontSize={20} fontWeight={700}>
            {a} + {b} = ?（求和）
          </text>

          {/* answer bubble */}
          <rect x={260} y={barY + barH + 58} width={200} height={44} rx={12} fill="#fef3c7" stroke="#f59e0b" strokeWidth={2} />
          <text x={360} y={barY + barH + 86} textAnchor="middle" fill="#92400e" fontSize={22} fontWeight={800}>
            {a} + {b} = {sum}
          </text>

          {/* rule */}
          <rect x={120} y={340} width={480} height={50} rx={10} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.5} />
          <text x={360} y={371} textAnchor="middle" fill="#1e40af" fontSize={17} fontWeight={600}>
            加数 + 加数 = 和（把两部分合在一起）
          </text>
        </g>
      );
    }

    if (mode === 'left') {
      return (
        <g>
          {/* full sum bar */}
          <text x={startX} y={barY - 12} fill="#475569" fontSize={15} fontWeight={600}>
            和 = {sum}（已知）
          </text>

          {/* left part a (known) */}
          <rect x={startX} y={barY} width={aW} height={barH} rx={8} fill="#3b82f6" />
          <text
            x={startX + aW / 2}
            y={barY + barH / 2 + 6}
            textAnchor="middle"
            fill="#fff"
            fontSize={18}
            fontWeight={700}
          >
            {a}
          </text>

          {/* right part b (cut away) */}
          <rect
            x={startX + aW}
            y={barY}
            width={bW}
            height={barH}
            rx={8}
            fill="#fecaca"
            stroke="#ef4444"
            strokeWidth={2.5}
            strokeDasharray="8 4"
          />
          <text
            x={startX + aW + bW / 2}
            y={barY + barH / 2 + 6}
            textAnchor="middle"
            fill="#dc2626"
            fontSize={18}
            fontWeight={700}
          >
            {b}
          </text>

          {/* scissors icon */}
          <text x={startX + aW - 4} y={barY - 4} fontSize={22}>
            ✂️
          </text>

          {/* arrow showing removal */}
          <line
            x1={startX + aW + bW / 2}
            y1={barY + barH + 10}
            x2={startX + aW + bW / 2}
            y2={barY + barH + 34}
            stroke="#ef4444"
            strokeWidth={2.5}
            markerEnd="url(#arrowRed)"
          />
          <text x={startX + aW + bW / 2} y={barY + barH + 52} textAnchor="middle" fill="#dc2626" fontSize={14}>
            拿走 b
          </text>

          {/* formula */}
          <text x={360} y={barY + barH + 78} textAnchor="middle" fill="#1e293b" fontSize={20} fontWeight={700}>
            {sum} - {b} = ?（求左部分 a）
          </text>

          {/* answer */}
          <rect x={260} y={barY + barH + 88} width={200} height={44} rx={12} fill="#dbeafe" stroke="#3b82f6" strokeWidth={2} />
          <text x={360} y={barY + barH + 116} textAnchor="middle" fill="#1e40af" fontSize={22} fontWeight={800}>
            a = {sum - b}
          </text>

          {/* rule */}
          <rect x={100} y={340} width={520} height={50} rx={10} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.5} />
          <text x={360} y={371} textAnchor="middle" fill="#991b1b" fontSize={17} fontWeight={600}>
            和 - 一个加数 = 另一个加数
          </text>
        </g>
      );
    }

    /* mode === 'right' */
    return (
      <g>
        {/* full sum bar */}
        <text x={startX} y={barY - 12} fill="#475569" fontSize={15} fontWeight={600}>
          和 = {sum}（已知）
        </text>

        {/* left part a (cut away) */}
        <rect
          x={startX}
          y={barY}
          width={aW}
          height={barH}
          rx={8}
          fill="#fecaca"
          stroke="#ef4444"
          strokeWidth={2.5}
          strokeDasharray="8 4"
        />
        <text
          x={startX + aW / 2}
          y={barY + barH / 2 + 6}
          textAnchor="middle"
          fill="#dc2626"
          fontSize={18}
          fontWeight={700}
        >
          {a}
        </text>

        {/* right part b (known) */}
        <rect x={startX + aW} y={barY} width={bW} height={barH} rx={8} fill="#22c55e" />
        <text
          x={startX + aW + bW / 2}
          y={barY + barH / 2 + 6}
          textAnchor="middle"
          fill="#fff"
          fontSize={18}
          fontWeight={700}
        >
          {b}
        </text>

        {/* scissors */}
        <text x={startX + aW - 4} y={barY - 4} fontSize={22}>
          ✂️
        </text>

        {/* arrow */}
        <line
          x1={startX + aW / 2}
          y1={barY + barH + 10}
          x2={startX + aW / 2}
          y2={barY + barH + 34}
          stroke="#ef4444"
          strokeWidth={2.5}
          markerEnd="url(#arrowRed)"
        />
        <text x={startX + aW / 2} y={barY + barH + 52} textAnchor="middle" fill="#dc2626" fontSize={14}>
          拿走 a
        </text>

        {/* formula */}
        <text x={360} y={barY + barH + 78} textAnchor="middle" fill="#1e293b" fontSize={20} fontWeight={700}>
          {sum} - {a} = ?（求右部分 b）
        </text>

        {/* answer */}
        <rect x={260} y={barY + barH + 88} width={200} height={44} rx={12} fill="#dcfce7" stroke="#22c55e" strokeWidth={2} />
        <text x={360} y={barY + barH + 116} textAnchor="middle" fill="#166534" fontSize={22} fontWeight={800}>
          b = {sum - a}
        </text>

        {/* rule */}
        <rect x={100} y={340} width={520} height={50} rx={10} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.5} />
        <text x={360} y={371} textAnchor="middle" fill="#991b1b" fontSize={17} fontWeight={600}>
          和 - 一个加数 = 另一个加数
        </text>
      </g>
    );
  };

  /* ── verification panel ── */
  const renderVerify = () => {
    if (!showVerify) return null;
    let lines: string[] = [];
    if (mode === 'sum') {
      lines.push(`验算（用减法）：${sum} - ${a} = ${b} ✓`);
      lines.push(`验算（用减法）：${sum} - ${b} = ${a} ✓`);
    } else if (mode === 'left') {
      lines.push(`验算（用加法）：${a} + ${b} = ${sum} ✓`);
    } else {
      lines.push(`验算（用加法）：${b} + ${a} = ${sum} ✓`);
    }

    return (
      <g>
        <rect x={100} y={268} width={520} height={lines.length * 30 + 20} rx={10} fill="#f0fdf4" stroke="#86efac" strokeWidth={1.5} />
        <text x={120} y={292} fill="#166534" fontSize={15} fontWeight={700}>
          💡 互逆验算小贴士
        </text>
        {lines.map((line, i) => (
          <text key={i} x={130} y={318 + i * 26} fill="#15803d" fontSize={15}>
            {line}
          </text>
        ))}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      {/* ── toolbar ── */}
      <div className={styles.labToolbar}>
        <span style={{ fontWeight: 700, fontSize: 18, marginRight: 12 }}>
          🧮 加减法各部分间的关系
        </span>
        {(Object.keys(MODE_LABELS) as Mode[]).map((m) => (
          <button
            key={m}
            className={mode === m ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => {
              setMode(m);
              setShowVerify(false);
            }}
          >
            {MODE_LABELS[m]}
          </button>
        ))}
      </div>

      {/* ── canvas ── */}
      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', background: '#f8fafc', borderRadius: 12 }}>
          {/* defs */}
          <defs>
            <marker id="arrowRed" markerWidth={8} markerHeight={8} refX={4} refY={4} orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#ef4444" />
            </marker>
          </defs>

          {renderBars()}
          {renderVerify()}
        </svg>

        {/* ── controls below SVG ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10, alignItems: 'center' }}>
          {/* presets */}
          {PRESETS.map((p) => (
            <button
              key={p.label}
              className={a === p.a && b === p.b ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </button>
          ))}

          <span style={{ width: 1, height: 28, background: '#cbd5e1' }} />

          {/* verify toggle */}
          <button
            className={showVerify ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setShowVerify((v) => !v)}
          >
            <CheckCircle2 size={16} style={{ marginRight: 4 }} />
            {showVerify ? '隐藏验算' : '验算一下'}
          </button>

          {/* reset */}
          <button className={styles.controlBtn} onClick={reset}>
            <RotateCcw size={16} style={{ marginRight: 4 }} />
            重置
          </button>
        </div>

        {/* sliders */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: '#3b82f6', fontWeight: 700 }}>a = {a}</span>
            <input
              type="range"
              min={5}
              max={40}
              value={a}
              onChange={(e) => {
                setA(Number(e.target.value));
                setShowVerify(false);
              }}
              style={{ width: 160, accentColor: '#3b82f6' }}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: '#22c55e', fontWeight: 700 }}>b = {b}</span>
            <input
              type="range"
              min={5}
              max={40}
              value={b}
              onChange={(e) => {
                setB(Number(e.target.value));
                setShowVerify(false);
              }}
              style={{ width: 160, accentColor: '#22c55e' }}
            />
          </label>

          <span style={{ fontWeight: 700, color: '#f59e0b' }}>和 = {sum}</span>
        </div>
      </div>
    </div>
  );
}