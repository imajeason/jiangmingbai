'use client';

import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface StepRow {
  before: string;
  hl: string;
  after: string;
  note: string;
}

interface Preset {
  label: string;
  expr: string;
  tip: string;
  rows: StepRow[];
}

const PRESETS: Preset[] = [
  {
    label: '① 含小 + 中括号',
    expr: '96 ÷ [(12 + 4) × 2]',
    tip: '先算小括号 ( )，再算中括号 [ ]，最后算括号外面。',
    rows: [
      { before: '96 ÷ [', hl: '(12 + 4)', after: ' × 2]', note: '第 1 步：先算小括号 12 + 4 = 16' },
      { before: '96 ÷ ', hl: '[16 × 2]', after: '', note: '第 2 步：再算中括号 16 × 2 = 32' },
      { before: '', hl: '96 ÷ 32', after: '', note: '第 3 步：最后算括号外面的除法' },
      { before: '', hl: '3', after: '', note: '✅ 计算完成！结果 = 3' },
    ],
  },
  {
    label: '② 同级易错题',
    expr: '24 ÷ 4 × 2 + 10',
    tip: '÷ 和 × 是同级运算，必须从左往右算，不能先算 4 × 2！',
    rows: [
      { before: '', hl: '24 ÷ 4', after: ' × 2 + 10', note: '第 1 步：同级从左往右，先算 24 ÷ 4 = 6' },
      { before: '', hl: '6 × 2', after: ' + 10', note: '第 2 步：再算乘法 6 × 2 = 12' },
      { before: '', hl: '12 + 10', after: '', note: '第 3 步：最后算加法' },
      { before: '', hl: '22', after: '', note: '✅ 计算完成！结果 = 22' },
    ],
  },
  {
    label: '③ 两头乘除中间加减',
    expr: '15 × 4 − 48 ÷ 6',
    tip: '乘除优先于加减，未算的部分要原样照抄对齐。',
    rows: [
      { before: '', hl: '15 × 4', after: ' − 48 ÷ 6', note: '第 1 步：先算乘法 15 × 4 = 60，后面照抄' },
      { before: '60 − ', hl: '48 ÷ 6', after: '', note: '第 2 步：再算除法 48 ÷ 6 = 8' },
      { before: '', hl: '60 − 8', after: '', note: '第 3 步：最后算减法' },
      { before: '', hl: '52', after: '', note: '✅ 计算完成！结果 = 52' },
    ],
  },
];

export default function IntegerMixedOpsLab() {
  const [pi, setPi] = useState(0);
  const [step, setStep] = useState(3);
  const p = PRESETS[pi];
  const last = p.rows.length - 1;

  const pick = (i: number) => {
    setPi(i);
    setStep(0);
  };

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#4338ca" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e1b4b' }}>整数四则混合运算 · 脱式步步高</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {PRESETS.map((pr, i) => (
          <button key={pr.label} onClick={() => pick(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: pi === i ? '2px solid #4338ca' : '1px solid #cbd5e1',
            background: pi === i ? '#eef2ff' : '#fff', color: pi === i ? '#3730a3' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{pr.label}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} style={{
          padding: '6px 12px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', cursor: step === 0 ? 'default' : 'pointer', opacity: step === 0 ? 0.5 : 1, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600,
        }}><ChevronLeft size={15} /> 上一步</button>
        <button onClick={() => setStep((s) => Math.min(last, s + 1))} disabled={step === last} style={{
          padding: '6px 12px', borderRadius: 8, border: '1px solid #4338ca', background: '#4338ca', color: '#fff', cursor: step === last ? 'default' : 'pointer', opacity: step === last ? 0.5 : 1, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600,
        }}>下一步 <ChevronRight size={15} /></button>
        <button onClick={() => setStep(last)} style={{
          padding: '6px 12px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600,
        }}><Layers size={14} /> 显示全部</button>
      </div>

      <svg viewBox="0 0 500 250" width="100%" style={{ maxHeight: 270, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <line x1={46} y1={20} x2={46} y2={228} stroke="#e2e8f0" strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={58} y={38} fontSize={18} fontFamily="ui-monospace, monospace" fontWeight={700} fill="#0f172a">
          {p.expr}
        </text>

        {p.rows.slice(0, step + 1).map((r, i) => {
          const y = 84 + i * 44;
          const isCur = i === step;
          return (
            <g key={i}>
              <text x={30} y={y} textAnchor="middle" fontSize={19} fontWeight={700} fill={isCur ? '#4338ca' : '#64748b'}>=</text>
              <text x={58} y={y} fontSize={17} fontFamily="ui-monospace, monospace" fontWeight={700}>
                <tspan fill="#334155">{r.before}</tspan>
                <tspan fill={isCur ? '#dc2626' : '#0f172a'}>{r.hl}</tspan>
                <tspan fill="#334155">{r.after}</tspan>
              </text>
              <text x={256} y={y} fontSize={11.5} fill={isCur ? '#4338ca' : '#64748b'} fontWeight={isCur ? 700 : 400}>
                {r.note}
              </text>
            </g>
          );
        })}
      </svg>

      <div style={{ marginTop: 12, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        ⚠️ <b>易错提醒：</b>{p.tip} 脱式计算时等号要写在算式左侧并上下对齐。
      </div>
    </div>
  );
}
