'use client';

import React, { useState } from 'react';
import { Sparkles, Minus, Plus, CheckCircle2, AlertTriangle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  dividend: number;
  divisor: number;
  correctQuotient: number;
  label: string;
  tip: string;
}

const PRESETS: Preset[] = [
  { dividend: 192, divisor: 32, correctQuotient: 6, label: '①四舍调小', tip: '把32看作30试商，初商偏大需调小' },
  { dividend: 197, divisor: 28, correctQuotient: 7, label: '②五入调大', tip: '把28看作30试商，初商偏小需调大' },
  { dividend: 240, divisor: 40, correctQuotient: 6, label: '③一次试对', tip: '把40看作40试商，正好一次成功！' },
];

export default function Division2DigitLab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [trialQuotient, setTrialQuotient] = useState(5);

  const preset = PRESETS[presetIdx];
  const product = trialQuotient * preset.divisor;
  const remainder = preset.dividend - product;
  const isCorrect = remainder >= 0 && remainder < preset.divisor;
  const isOver = product > preset.dividend;
  const isUnder = remainder >= preset.divisor;

  let statusColor = '#f59e0b';
  let statusText = '';
  if (isOver) {
    statusColor = '#ef4444';
    statusText = `商大了！${trialQuotient}×${preset.divisor}=${product} > ${preset.dividend}，调小1！`;
  } else if (isUnder) {
    statusColor = '#f97316';
    statusText = `商小了！余数${remainder} ≥ 除数${preset.divisor}，调大1！`;
  } else if (isCorrect) {
    statusColor = '#22c55e';
    statusText = `✅ 正确！${trialQuotient}×${preset.divisor}=${product}，余数${remainder} < ${preset.divisor}`;
  }

  const barMaxWidth = 300;
  const dividendBarW = barMaxWidth;
  const productBarW = Math.min((product / preset.dividend) * barMaxWidth, barMaxWidth + 40);
  const remainderBarW = isOver ? 0 : (Math.max(remainder, 0) / preset.dividend) * barMaxWidth;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 520, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>试商与调商大挑战</span>
      </div>

      {/* Preset selector */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {PRESETS.map((p, i) => (
          <button
            key={i}
            onClick={() => { setPresetIdx(i); setTrialQuotient(Math.max(1, p.correctQuotient - 1)); }}
            style={{
              padding: '6px 12px', borderRadius: 8, border: i === presetIdx ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: i === presetIdx ? '#dbeafe' : '#f8fafc', color: '#1e40af', fontWeight: 600, fontSize: 13, cursor: 'pointer'
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Problem display */}
      <div style={{ background: '#f0f9ff', borderRadius: 10, padding: '12px 16px', marginBottom: 12, textAlign: 'center' }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: '#1e3a8a' }}>
          {preset.dividend} ÷ {preset.divisor} = ?
        </span>
        <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{preset.tip}</div>
      </div>

      {/* Trial quotient control */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 14 }}>
        <button onClick={() => setTrialQuotient(q => Math.max(1, q - 1))} style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid #94a3b8', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Minus size={18} color="#475569" />
        </button>
        <div style={{ fontSize: 28, fontWeight: 800, color: '#1e40af', minWidth: 40, textAlign: 'center' }}>{trialQuotient}</div>
        <button onClick={() => setTrialQuotient(q => Math.min(15, q + 1))} style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid #94a3b8', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Plus size={18} color="#475569" />
        </button>
        <span style={{ fontSize: 14, color: '#64748b', marginLeft: 8 }}>← 试商数字 →</span>
      </div>

      {/* SVG Balance visualization */}
      <svg viewBox="0 0 420 200" width="100%" style={{ maxHeight: 200, display: 'block', margin: '0 auto' }}>
        {/* Dividend bar */}
        <rect x={60} y={30} width={dividendBarW} height={36} rx={6} fill="#bfdbfe" stroke="#3b82f6" strokeWidth={1.5} />
        <text x={60 + dividendBarW / 2} y={53} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e40af">被除数 {preset.dividend}</text>

        {/* Product bar */}
        <rect x={60} y={80} width={Math.min(productBarW, 340)} height={36} rx={6} fill={isOver ? '#fecaca' : '#bbf7d0'} stroke={isOver ? '#ef4444' : '#22c55e'} strokeWidth={1.5} />
        <text x={60 + Math.min(productBarW, 340) / 2} y={103} textAnchor="middle" fontSize={13} fontWeight={600} fill={isOver ? '#991b1b' : '#166534'}>
          {trialQuotient}×{preset.divisor}={product}
        </text>

        {/* Remainder indicator */}
        {!isOver && remainder >= 0 && (
          <>
            <rect x={60 + productBarW} y={80} width={Math.min(remainderBarW, 340 - productBarW)} height={36} rx={4} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1} />
            <text x={60 + productBarW + Math.min(remainderBarW, 340 - productBarW) / 2} y={103} textAnchor="middle" fontSize={12} fontWeight={600} fill="#92400e">
              余{remainder}
            </text>
          </>
        )}

        {/* Status message */}
        <rect x={30} y={140} width={360} height={44} rx={8} fill={statusColor + '22'} stroke={statusColor} strokeWidth={1.5} />
        {isCorrect ? (
          <CheckCircle2 x={42} y={150} size={24} color="#22c55e" />
        ) : (
          <AlertTriangle x={42} y={150} size={24} color={statusColor} />
        )}
        <text x={76} y={166} fontSize={13} fontWeight={600} fill={isOver ? '#991b1b' : isUnder ? '#9a3412' : '#166534'}>
          {statusText.length > 30 ? statusText.slice(0, 30) + '…' : statusText}
        </text>
      </svg>

      {/* Conclusion card */}
      <div style={{ marginTop: 12, background: '#fefce8', border: '1px solid #fde047', borderRadius: 10, padding: '10px 14px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#854d0e', marginBottom: 4 }}>💡 算理提示</div>
        <div style={{ fontSize: 12, color: '#713f12', lineHeight: 1.6 }}>
          {isCorrect && trialQuotient === preset.correctQuotient
            ? `太棒了！${preset.dividend}÷${preset.divisor}=${preset.correctQuotient}，余数${remainder}。`
            : `当前试商${trialQuotient}，正确商是${preset.correctQuotient}。${preset.tip}`}
        </div>
      </div>
    </div>
  );
}