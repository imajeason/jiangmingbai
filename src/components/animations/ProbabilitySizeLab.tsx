'use client';

import React, { useState } from 'react';

export default function ProbabilitySizeLab() {
  const [redCount, setRedCount] = useState<number>(6);
  const [blueCount, setBlueCount] = useState<number>(2);
  const [redHits, setRedHits] = useState<number>(0);
  const [blueHits, setBlueHits] = useState<number>(0);

  const total = redCount + blueCount;
  const totalDraws = redHits + blueHits;

  const drawMany = (times: number) => {
    let r = 0;
    let b = 0;
    for (let i = 0; i < times; i++) {
      if (Math.random() * total < redCount) r++;
      else b++;
    }
    setRedHits((prev) => prev + r);
    setBlueHits((prev) => prev + b);
  };

  const reset = () => {
    setRedHits(0);
    setBlueHits(0);
  };

  const fair = redCount === blueCount;
  const redTheoryPct = Math.round((redCount / total) * 100);
  const blueTheoryPct = 100 - redTheoryPct;
  const redExpPct = totalDraws > 0 ? Math.round((redHits / totalDraws) * 100) : 0;
  const blueExpPct = totalDraws > 0 ? 100 - redExpPct : 0;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 12, fontSize: 13.5, color: '#991b1b' }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>红球数量：{redCount} 个</div>
          <input
            type="range"
            min={1}
            max={9}
            value={redCount}
            onChange={(e) => {
              setRedCount(Number(e.target.value));
              reset();
            }}
            style={{ width: '100%' }}
          />
        </label>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 12, padding: 12, fontSize: 13.5, color: '#1e3a8a' }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>蓝球数量：{blueCount} 个</div>
          <input
            type="range"
            min={1}
            max={9}
            value={blueCount}
            onChange={(e) => {
              setBlueCount(Number(e.target.value));
              reset();
            }}
            style={{ width: '100%' }}
          />
        </label>
      </div>

      {/* Balls preview */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: 12, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0', marginBottom: 14, alignItems: 'center' }}>
        {Array.from({ length: redCount }).map((_, i) => (
          <span key={`r-${i}`} style={{ width: 26, height: 26, borderRadius: '50%', background: '#ef4444', border: '2px solid #991b1b', display: 'inline-block' }} />
        ))}
        {Array.from({ length: blueCount }).map((_, i) => (
          <span key={`b-${i}`} style={{ width: 26, height: 26, borderRadius: '50%', background: '#3b82f6', border: '2px solid #1e3a8a', display: 'inline-block' }} />
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 700, color: fair ? '#047857' : '#b45309' }}>
          {fair ? '✓ 数量相等：游戏公平！' : redCount > blueCount ? '⚠ 红球多：红方赢面大（不公平）' : '⚠ 蓝球多：蓝方赢面大（不公平）'}
        </span>
      </div>

      {/* Draw controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button onClick={() => drawMany(1)} style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: '#0f172a', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          摸 1 次
        </button>
        <button onClick={() => drawMany(20)} style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          摸 20 次
        </button>
        <button onClick={() => drawMany(200)} style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: '#059669', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          摸 200 次（看规律）
        </button>
        <button onClick={reset} style={{ padding: '7px 14px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#f8fafc', color: '#334155', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          清零重来
        </button>
      </div>

      {/* Bars comparison */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
          理论比例（共 {total} 个球）
        </div>
        <div style={{ display: 'flex', height: 24, borderRadius: 8, overflow: 'hidden', border: '1px solid #cbd5e1' }}>
          <div style={{ width: `${redTheoryPct}%`, background: '#ef4444', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {redTheoryPct >= 15 ? `红 ${redTheoryPct}%` : ''}
          </div>
          <div style={{ width: `${blueTheoryPct}%`, background: '#3b82f6', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {blueTheoryPct >= 15 ? `蓝 ${blueTheoryPct}%` : ''}
          </div>
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', margin: '14px 0 8px' }}>
          实际摸球记录（共 {totalDraws} 次：红 {redHits} 次，蓝 {blueHits} 次）
        </div>
        {totalDraws === 0 ? (
          <div style={{ fontSize: 12.5, color: '#64748b' }}>先点击上方按钮开始摸球实验，次数越多，实际比例越接近理论比例！</div>
        ) : (
          <div style={{ display: 'flex', height: 24, borderRadius: 8, overflow: 'hidden', border: '1px solid #cbd5e1' }}>
            <div style={{ width: `${redExpPct}%`, background: '#f87171', color: '#7f1d1d', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {redExpPct >= 15 ? `红 ${redExpPct}%` : ''}
            </div>
            <div style={{ width: `${blueExpPct}%`, background: '#60a5fa', color: '#1e3a8a', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {blueExpPct >= 15 ? `蓝 ${blueExpPct}%` : ''}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
