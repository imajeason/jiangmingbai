'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingBag, Car, Play, Pause } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'shop' | 'travel';
type Slot = 'top' | 'left' | 'right';

export default function QuantityRelationsLab() {
  const [mode, setMode] = useState<Mode>('shop');
  const [unknown, setUnknown] = useState<Slot>('top');
  const [unit, setUnit] = useState(12);
  const [qty, setQty] = useState(5);
  const [speed, setSpeed] = useState(60);
  const [time, setTime] = useState(3);
  const [running, setRunning] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (mode !== 'travel' || !running) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 1 ? 0 : Number((p + 0.015).toFixed(3))));
    }, 50);
    return () => clearInterval(id);
  }, [mode, running]);

  const total = unit * qty;
  const dist = speed * time;

  const topName = mode === 'shop' ? '总价' : '路程';
  const leftName = mode === 'shop' ? '单价' : '速度';
  const rightName = mode === 'shop' ? '数量' : '时间';
  const topVal = mode === 'shop' ? `${total}元` : `${dist}km`;
  const leftVal = mode === 'shop' ? `${unit}元/件` : `${speed}km/h`;
  const rightVal = mode === 'shop' ? `${qty}件` : `${time}小时`;

  const formula =
    mode === 'shop'
      ? unknown === 'top'
        ? `总价 = 单价 × 数量 = ${unit} × ${qty} = ${total} 元`
        : unknown === 'left'
          ? `单价 = 总价 ÷ 数量 = ${total} ÷ ${qty} = ${unit} 元/件`
          : `数量 = 总价 ÷ 单价 = ${total} ÷ ${unit} = ${qty} 件`
      : unknown === 'top'
        ? `路程 = 速度 × 时间 = ${speed} × ${time} = ${dist} 千米`
        : unknown === 'left'
          ? `速度 = 路程 ÷ 时间 = ${dist} ÷ ${time} = ${speed} 千米/时`
          : `时间 = 路程 ÷ 速度 = ${dist} ÷ ${speed} = ${time} 小时`;

  const slots: { key: Slot; cx: number; cy: number; label: string; val: string; color: string }[] = [
    { key: 'top', cx: 220, cy: 76, label: topName, val: topVal, color: mode === 'shop' ? '#f97316' : '#7c3aed' },
    { key: 'left', cx: 100, cy: 220, label: leftName, val: leftVal, color: '#0284c7' },
    { key: 'right', cx: 340, cy: 220, label: rightName, val: rightVal, color: '#16a34a' },
  ];

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>常见数量关系 · 万能三角实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setMode('shop')} style={{
          flex: 1, padding: '8px 0', borderRadius: 8, border: mode === 'shop' ? '2px solid #f97316' : '1px solid #cbd5e1',
          background: mode === 'shop' ? '#fff7ed' : '#fff', color: mode === 'shop' ? '#c2410c' : '#475569',
          fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}><ShoppingBag size={16} /> 购物模型</button>
        <button onClick={() => { setMode('travel'); setProgress(0); }} style={{
          flex: 1, padding: '8px 0', borderRadius: 8, border: mode === 'travel' ? '2px solid #7c3aed' : '1px solid #cbd5e1',
          background: mode === 'travel' ? '#f5f3ff' : '#fff', color: mode === 'travel' ? '#6d28d9' : '#475569',
          fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}><Car size={16} /> 行程模型</button>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
        {mode === 'shop' ? (
          <>
            <label style={{ flex: 1, minWidth: 160, fontSize: 13, fontWeight: 600, color: '#334155' }}>
              单价：{unit} 元/件
              <input type="range" min={2} max={50} value={unit} onChange={(e) => setUnit(+e.target.value)} style={{ width: '100%' }} />
            </label>
            <label style={{ flex: 1, minWidth: 160, fontSize: 13, fontWeight: 600, color: '#334155' }}>
              数量：{qty} 件
              <input type="range" min={1} max={15} value={qty} onChange={(e) => setQty(+e.target.value)} style={{ width: '100%' }} />
            </label>
          </>
        ) : (
          <>
            <label style={{ flex: 1, minWidth: 160, fontSize: 13, fontWeight: 600, color: '#334155' }}>
              速度：{speed} 千米/时
              <input type="range" min={20} max={120} step={5} value={speed} onChange={(e) => setSpeed(+e.target.value)} style={{ width: '100%' }} />
            </label>
            <label style={{ flex: 1, minWidth: 160, fontSize: 13, fontWeight: 600, color: '#334155' }}>
              时间：{time} 小时
              <input type="range" min={1} max={8} value={time} onChange={(e) => setTime(+e.target.value)} style={{ width: '100%' }} />
            </label>
          </>
        )}
      </div>

      <svg viewBox="0 0 440 310" width="100%" style={{ maxHeight: 320, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <polygon points="220,76 100,220 340,220" fill="#fff" stroke="#cbd5e1" strokeWidth={2.5} strokeLinejoin="round" />

        {/* Edge operators */}
        <circle cx={154} cy={150} r={14} fill="#fff" stroke="#94a3b8" strokeWidth={1.5} />
        <text x={154} y={155} textAnchor="middle" fontSize={14} fontWeight={700} fill="#475569">÷</text>
        <circle cx={286} cy={150} r={14} fill="#fff" stroke="#94a3b8" strokeWidth={1.5} />
        <text x={286} y={155} textAnchor="middle" fontSize={14} fontWeight={700} fill="#475569">÷</text>
        <circle cx={220} cy={220} r={14} fill="#fff" stroke="#94a3b8" strokeWidth={1.5} />
        <text x={220} y={225} textAnchor="middle" fontSize={14} fontWeight={700} fill="#475569">×</text>

        <text x={220} y={182} textAnchor="middle" fontSize={11} fill="#94a3b8">点击任意圆圈设为未知 ?</text>

        {slots.map((s) => {
          const isHidden = unknown === s.key;
          return (
            <g key={s.key} onClick={() => setUnknown(s.key)} style={{ cursor: 'pointer' }}>
              <circle cx={s.cx} cy={s.cy} r={38} fill={isHidden ? '#fef3c7' : '#fff'} stroke={isHidden ? '#f59e0b' : s.color} strokeWidth={3} />
              <text x={s.cx} y={s.key === 'top' ? s.cy - 46 : s.cy + 56} textAnchor="middle" fontSize={13} fontWeight={700} fill={s.color}>
                {s.label}
              </text>
              <text x={s.cx} y={s.cy + 6} textAnchor="middle" fontSize={isHidden ? 22 : 12.5} fontWeight={800} fill={isHidden ? '#b45309' : s.color}>
                {isHidden ? '?' : s.val}
              </text>
            </g>
          );
        })}

        {mode === 'travel' && (
          <g>
            <line x1={60} y1={294} x2={380} y2={294} stroke="#cbd5e1" strokeWidth={5} strokeLinecap="round" />
            <line x1={60} y1={294} x2={60 + 320 * progress} y2={294} stroke="#7c3aed" strokeWidth={5} strokeLinecap="round" />
            <text x={60 + 320 * progress} y={288} textAnchor="middle" fontSize={16}>🚗</text>
          </g>
        )}
      </svg>

      <div style={{ marginTop: 12, padding: '12px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#1e3a8a' }}>🔍 {formula}</div>
        {mode === 'travel' && (
          <button onClick={() => setRunning((r) => !r)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #93c5fd', background: '#fff', cursor: 'pointer', fontSize: 12, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            {running ? <Pause size={13} /> : <Play size={13} />} {running ? '暂停' : '继续'}
          </button>
        )}
      </div>
    </div>
  );
}
