'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Preset {
  name: string;
  a: number;
  b: number;
  c: number;
  aName: string;
  bName: string;
  cName: string;
  money: boolean;
  emoji: string;
  problem: string;
}

const PRESETS: Preset[] = [
  { name: '矿泉水装箱', a: 6, b: 12, c: 2, aName: '箱', bName: '瓶', cName: '元', money: true, emoji: '💧', problem: '6 箱矿泉水，每箱 12 瓶，每瓶 2 元，一共多少钱？' },
  { name: '图书架摆书', a: 3, b: 4, c: 5, aName: '架', bName: '层', cName: '本', money: false, emoji: '📚', problem: '3 个书架，每架 4 层，每层 5 本书，一共多少本？' },
  { name: '团体门票', a: 4, b: 15, c: 8, aName: '班', bName: '人', cName: '元', money: true, emoji: '🎫', problem: '4 个班看比赛，每班 15 人，每人票价 8 元，共需多少元？' },
];

export default function TwoDigitMulAppsLab() {
  const [idx, setIdx] = useState(0);
  const [method, setMethod] = useState<1 | 2>(1);
  const p = PRESETS[idx];
  const [a, setA] = useState(p.a);
  const [b, setB] = useState(p.b);
  const [c, setC] = useState(p.c);

  const pick = (i: number) => {
    setIdx(i);
    setA(PRESETS[i].a);
    setB(PRESETS[i].b);
    setC(PRESETS[i].c);
  };

  const totalItems = a * b;
  const perGroup = b * c;
  const total = a * b * c;
  const unit = p.money ? '元' : p.cName;

  const boxW = Math.min(60, Math.floor((390 - (a - 1) * 8) / a));
  const startX = 225 - (a * boxW + (a - 1) * 8) / 2;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 680, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>两位数乘法的应用 · 连乘实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {PRESETS.map((pr, i) => (
          <button key={pr.name} onClick={() => pick(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: idx === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: idx === i ? '#dbeafe' : '#fff', color: idx === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{pr.emoji} {pr.name}</button>
        ))}
      </div>

      <div style={{ background: '#fef9c3', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#713f12', marginBottom: 10 }}>
        📖 {a} {p.aName}，每{p.aName} {b} {p.bName}，每{p.bName} {c} {p.cName}，一共多少{unit}？
      </div>

      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 10 }}>
        <label style={{ flex: 1, minWidth: 140, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          {p.aName}数：{a}
          <input type="range" min={2} max={6} value={a} onChange={(e) => setA(+e.target.value)} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: 1, minWidth: 140, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          每{p.aName}{p.bName}数：{b}
          <input type="range" min={2} max={20} value={b} onChange={(e) => setB(+e.target.value)} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: 1, minWidth: 140, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          每{p.bName}{unit}数：{c}
          <input type="range" min={1} max={25} value={c} onChange={(e) => setC(+e.target.value)} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setMethod(1)} style={{
          flex: 1, padding: '7px 10px', borderRadius: 8, border: method === 1 ? '2px solid #2563eb' : '1px solid #cbd5e1',
          background: method === 1 ? '#eff6ff' : '#fff', color: method === 1 ? '#1d4ed8' : '#475569', fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>思路一：先算总{p.bName}数 {c}×({b}×{a})</button>
        <button onClick={() => setMethod(2)} style={{
          flex: 1, padding: '7px 10px', borderRadius: 8, border: method === 2 ? '2px solid #f59e0b' : '1px solid #cbd5e1',
          background: method === 2 ? '#fffbeb' : '#fff', color: method === 2 ? '#b45309' : '#475569', fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>思路二：先算每{p.aName}量 ({c}×{b})×{a}</button>
      </div>

      <svg viewBox="0 0 450 250" width="100%" style={{ maxHeight: 270, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={225} y={24} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">
          {method === 1 ? `${c} × (${b} × ${a}) = ${c} × ${totalItems} = ${total}` : `(${c} × ${b}) × ${a} = ${perGroup} × ${a} = ${total}`}
        </text>

        {Array.from({ length: a }).map((_, i) => {
          const x = startX + i * (boxW + 8);
          return (
            <g key={i}>
              <rect x={x} y={44} width={boxW} height={74} rx={8} fill={method === 1 ? '#dbeafe' : '#fef3c7'} stroke={method === 1 ? '#2563eb' : '#f59e0b'} strokeWidth={2} />
              <text x={x + boxW / 2} y={66} textAnchor="middle" fontSize={16}>{p.emoji}</text>
              <text x={x + boxW / 2} y={86} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e293b">{b}{p.bName}</text>
              <text x={x + boxW / 2} y={104} textAnchor="middle" fontSize={10} fill="#64748b">
                {method === 2 ? `${perGroup}${unit}` : `第${i + 1}${p.aName}`}
              </text>
            </g>
          );
        })}

        {/* Calculation tree */}
        <rect x={45} y={142} width={170} height={36} rx={8} fill={method === 1 ? '#dbeafe' : '#fff7ed'} stroke={method === 1 ? '#2563eb' : '#f59e0b'} strokeWidth={1.8} />
        <text x={130} y={165} textAnchor="middle" fontSize={13} fontWeight={700} fill={method === 1 ? '#1e40af' : '#b45309'}>
          {method === 1 ? `① ${b}×${a} = ${totalItems}${p.bName}` : `① ${c}×${b} = ${perGroup}${unit}/${p.aName}`}
        </text>

        <line x1={215} y1={160} x2={245} y2={160} stroke="#64748b" strokeWidth={2} />
        <polygon points="245,160 237,155 237,165" fill="#64748b" />

        <rect x={247} y={142} width={160} height={36} rx={8} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.8} />
        <text x={327} y={165} textAnchor="middle" fontSize={13} fontWeight={700} fill="#166534">
          {method === 1 ? `② ${c}×${totalItems} = ${total}${unit}` : `② ${perGroup}×${a} = ${total}${unit}`}
        </text>

        <rect x={85} y={196} width={280} height={36} rx={10} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.8} />
        <text x={225} y={219} textAnchor="middle" fontSize={14} fontWeight={700} fill="#065f46">
          两种方法结果一致：一共 {total} {unit} ✓
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>统一约定 <b>每份数 × 份数 = 总数</b>（如每箱 <b>{b}</b> 瓶 × <b>{a}</b> 箱 = <b>{totalItems}</b> 瓶），两种凑整思路结果相同！</span>
      </div>
    </div>
  );
}
