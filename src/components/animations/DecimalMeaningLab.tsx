'use client';

import React, { useState } from 'react';
import { Sparkles, Grid3X3, Divide } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function DecimalMeaningLab() {
  const [mode, setMode] = useState<'explore' | 'compare'>('explore');
  const [filled, setFilled] = useState(35);
  const [compareTenths, setCompareTenths] = useState(5);

  const renderGrid10x10 = (count: number, color: string, ox: number, oy: number) => {
    const cells = [];
    for (let i = 0; i < 100; i++) {
      const row = Math.floor(i / 10);
      const col = i % 10;
      const x = ox + col * 24;
      const y = oy + row * 24;
      cells.push(
        <rect
          key={i}
          x={x}
          y={y}
          width={23}
          height={23}
          rx={2}
          fill={i < count ? color : '#f1f5f9'}
          stroke="#cbd5e1"
          strokeWidth={0.5}
        />
      );
    }
    return cells;
  };

  const renderTenths = (count: number, ox: number) => {
    const bars = [];
    for (let i = 0; i < 10; i++) {
      const y = 20 + i * 32;
      bars.push(
        <rect
          key={i}
          x={ox}
          y={y}
          width={200}
          height={28}
          rx={3}
          fill={i < count ? '#3b82f6' : '#f1f5f9'}
          stroke="#94a3b8"
          strokeWidth={0.8}
        />
      );
    }
    return bars;
  };

  const renderHundredths = (count: number, ox: number) => {
    const cells = [];
    for (let i = 0; i < 100; i++) {
      const row = Math.floor(i / 10);
      const col = i % 10;
      const x = ox + col * 24;
      const y = 20 + row * 32;
      cells.push(
        <rect
          key={i}
          x={x}
          y={y}
          width={23}
          height={28}
          rx={2}
          fill={i < count ? '#f97316' : '#f1f5f9'}
          stroke="#94a3b8"
          strokeWidth={0.5}
        />
      );
    }
    return cells;
  };

  const fraction = `${filled}/100`;
  const decimal = `0.${String(filled).padStart(2, '0')}`;
  const tenthsCount = Math.floor(filled / 10);
  const remainder = filled % 10;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 700, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>百格图小数意义探索器</span>
      </div>

      {/* Mode Toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => setMode('explore')}
          style={{
            padding: '6px 14px', borderRadius: 8, border: mode === 'explore' ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: mode === 'explore' ? '#dbeafe' : '#fff', cursor: 'pointer', fontWeight: 600, fontSize: 13, color: '#1e40af'
          }}
        >
          <Grid3X3 size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          探索模式
        </button>
        <button
          onClick={() => setMode('compare')}
          style={{
            padding: '6px 14px', borderRadius: 8, border: mode === 'compare' ? '2px solid #f97316' : '1px solid #cbd5e1',
            background: mode === 'compare' ? '#fff7ed' : '#fff', cursor: 'pointer', fontWeight: 600, fontSize: 13, color: '#c2410c'
          }}
        >
          <Divide size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          对比模式
        </button>
      </div>

      {mode === 'explore' && (
        <>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>
              涂色格数：{filled}（拖动滑块观察变化）
            </label>
            <input
              type="range" min={0} max={100} value={filled}
              onChange={(e) => setFilled(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#3b82f6', marginTop: 4 }}
            />
          </div>

          <svg viewBox="0 0 280 270" width="100%" style={{ maxHeight: 320, display: 'block', margin: '0 auto' }}>
            <text x={140} y={16} textAnchor="middle" fontSize={13} fill="#1e3a8a" fontWeight={700}>
              百格图（共100格）
            </text>
            {renderGrid10x10(filled, '#3b82f6', 20, 24)}
          </svg>

          {/* Info Cards */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
            <div className={styles.labBadge} style={{ background: '#dbeafe', padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 700, color: '#1e40af' }}>
              分数：{fraction}
            </div>
            <div className={styles.labBadge} style={{ background: '#dcfce7', padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 700, color: '#166534' }}>
              小数：{decimal}
            </div>
            <div className={styles.labBadge} style={{ background: '#fef9c3', padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 700, color: '#854d0e' }}>
              {tenthsCount}个0.1 + {remainder}个0.01 = {decimal}
            </div>
          </div>

          <div style={{ marginTop: 12, padding: 12, background: '#f0fdf4', borderRadius: 10, border: '1px solid #bbf7d0', fontSize: 13, color: '#166534', lineHeight: 1.7 }}>
            <strong>💡 算理提示：</strong>把一个大正方形平均分成100份，每份是 <b>百分之一（0.01）</b>。涂了{filled}格就是{filled}个0.01，也就是 {decimal}。
          </div>
        </>
      )}

      {mode === 'compare' && (
        <>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>
              选择十分位：0.{compareTenths} 与 0.{compareTenths}0 对比
            </label>
            <input
              type="range" min={1} max={9} value={compareTenths}
              onChange={(e) => setCompareTenths(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#f97316', marginTop: 4 }}
            />
          </div>

          <svg viewBox="0 0 520 364" width="100%" style={{ maxHeight: 380, display: 'block', margin: '0 auto' }}>
            {/* Left: tenths */}
            <text x={110} y={14} textAnchor="middle" fontSize={13} fill="#1e40af" fontWeight={700}>
              十分之一：{compareTenths}条 = 0.{compareTenths}
            </text>
            {renderTenths(compareTenths, 10)}

            {/* Right: hundredths */}
            <text x={380} y={14} textAnchor="middle" fontSize={13} fill="#c2410c" fontWeight={700}>
              百分之一：{compareTenths * 10}格 = 0.{compareTenths}0
            </text>
            {renderHundredths(compareTenths * 10, 260)}

            {/* Equals sign centered cleanly in gap (210..260) */}
            <text x={235} y={190} textAnchor="middle" fontSize={30} fill="#334155" fontWeight={700}>
              =
            </text>

            {/* Labels */}
            <text x={110} y={352} textAnchor="middle" fontSize={12} fill="#64748b">
              计数单位：0.1（十分之一）
            </text>
            <text x={380} y={352} textAnchor="middle" fontSize={12} fill="#64748b">
              计数单位：0.01（百分之一）
            </text>
          </svg>

          <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
            <div className={styles.labBadge} style={{ background: '#dbeafe', padding: '8px 14px', borderRadius: 8, fontSize: 15, fontWeight: 700, color: '#1e40af' }}>
              0.{compareTenths} = {compareTenths}/10
            </div>
            <div className={styles.labBadge} style={{ background: '#dcfce7', padding: '8px 14px', borderRadius: 8, fontSize: 15, fontWeight: 700, color: '#166534' }}>
              0.{compareTenths}0 = {compareTenths * 10}/100
            </div>
            <div className={styles.labBadge} style={{ background: '#fef9c3', padding: '8px 14px', borderRadius: 8, fontSize: 15, fontWeight: 700, color: '#854d0e' }}>
              0.{compareTenths} = 0.{compareTenths}0 ✓
            </div>
          </div>

          <div style={{ marginTop: 12, padding: 12, background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', lineHeight: 1.7 }}>
            <strong>💡 结论：</strong>0.{compareTenths} 和 0.{compareTenths}0 大小相等，但计数单位不同。0.{compareTenths} 的计数单位是 0.1（十分之一），0.{compareTenths}0 的计数单位是 0.01（百分之一）。小数末尾添上“0”或去掉“0”，小数的大小不变——这就是<b>小数的性质</b>！
          </div>
        </>
      )}
    </div>
  );
}