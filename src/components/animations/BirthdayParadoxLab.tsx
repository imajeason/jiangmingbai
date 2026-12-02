'use client';

import React, { useState, useMemo } from 'react';
import styles from '@/styles/animations.module.css';
import { Sparkles, Shuffle, RotateCcw, Users, Cake } from 'lucide-react';

// 计算 n 个人至少有 2 人同生日的精确概率
function calcBirthdayProb(n: number): number {
  if (n <= 1) return 0;
  if (n >= 366) return 1;
  let noMatch = 1;
  for (let i = 0; i < n; i++) {
    noMatch *= (365 - i) / 365;
  }
  return 1 - noMatch;
}

// 把一年中的第 day 天 (0..364) 格式化为 "M月D日"
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function formatDayOfYear(dayIdx: number): string {
  let rem = dayIdx;
  for (let m = 0; m < 12; m++) {
    if (rem < MONTH_DAYS[m]) {
      return `${m + 1}/${rem + 1}`;
    }
    rem -= MONTH_DAYS[m];
  }
  return '12/31';
}

export default function BirthdayParadoxLab() {
  const [n, setN] = useState<number>(23);
  const [sampleDays, setSampleDays] = useState<number[]>(() =>
    Array.from({ length: 23 }, () => Math.floor(Math.random() * 365))
  );
  const [simTrials, setSimTrials] = useState<number>(0);
  const [simHits, setSimHits] = useState<number>(0);

  const prob = useMemo(() => calcBirthdayProb(n), [n]);
  const pairsCount = (n * (n - 1)) / 2;

  // 统计当前随机抽样的生日碰撞情况
  const { duplicateDays, collisionCount } = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const d of sampleDays) {
      counts[d] = (counts[d] || 0) + 1;
    }
    const dups = new Set<number>();
    let pairs = 0;
    Object.entries(counts).forEach(([dayStr, cnt]) => {
      if (cnt >= 2) {
        dups.add(Number(dayStr));
        pairs += (cnt * (cnt - 1)) / 2;
      }
    });
    return { duplicateDays: dups, collisionCount: pairs };
  }, [sampleDays]);

  const drawOneClass = (size: number = n) => {
    const days = Array.from({ length: size }, () => Math.floor(Math.random() * 365));
    setSampleDays(days);
    const hasCollision = new Set(days).size < days.length;
    setSimTrials((t) => t + 1);
    if (hasCollision) setSimHits((h) => h + 1);
  };

  const handleNChange = (nextN: number) => {
    setN(nextN);
    const days = Array.from({ length: nextN }, () => Math.floor(Math.random() * 365));
    setSampleDays(days);
    setSimTrials(0);
    setSimHits(0);
  };

  const runBatchSim = (count = 200) => {
    let hits = 0;
    let lastDays: number[] = [];
    for (let t = 0; t < count; t++) {
      const seen = new Set<number>();
      let collided = false;
      const days: number[] = [];
      for (let i = 0; i < n; i++) {
        const d = Math.floor(Math.random() * 365);
        days.push(d);
        if (seen.has(d)) collided = true;
        seen.add(d);
      }
      if (collided) hits++;
      if (t === count - 1) lastDays = days;
    }
    setSampleDays(lastDays);
    setSimTrials((prev) => prev + count);
    setSimHits((prev) => prev + hits);
  };

  // 构建概率曲线 SVG 坐标 (n = 1..70)
  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let k = 1; k <= 70; k++) {
      const x = 44 + ((k - 1) / 69) * 330;
      const y = 175 - calcBirthdayProb(k) * 145;
      pts.push(`${k === 1 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const currentX = 44 + ((Math.min(n, 70) - 1) / 69) * 330;
  const currentY = 175 - prob * 145;
  const x23 = 44 + ((23 - 1) / 69) * 330;
  const y23 = 175 - calcBirthdayProb(23) * 145;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar} style={{ flexWrap: 'wrap', gap: '10px' }}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#db2777" />
          <span>生日悖论实验室：握手配对爆发与班级随机抽样</span>
        </div>
        <div className={styles.labControls} style={{ flexWrap: 'wrap' }}>
          <button className={styles.controlBtn} onClick={() => handleNChange(23)}>
            23人 (过半线)
          </button>
          <button className={styles.controlBtn} onClick={() => handleNChange(50)}>
            50人 (标准班级)
          </button>
          <button className={`${styles.controlBtn} ${styles.controlBtnActive}`} onClick={() => drawOneClass(n)}>
            <Shuffle size={14} />
            <span>随机抽一个班</span>
          </button>
          <button className={styles.controlBtn} onClick={() => runBatchSim(200)}>
            <span>连抽 200 个班</span>
          </button>
          <button className={styles.controlBtn} onClick={() => handleNChange(23)}>
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* 主内容区 */}
      <div className={styles.canvasWrapper} style={{ gap: '20px', padding: '22px 20px' }}>
        {/* 上半区：概率曲线 + 核心指标 */}
        <div
          style={{
            width: '100%',
            maxWidth: '720px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '18px',
            alignItems: 'center',
          }}
        >
          {/* SVG 概率 S 型曲线 */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: '14px',
              border: '1px solid #e2e8f0',
              padding: '10px',
            }}
          >
            <svg viewBox="0 0 400 210" width="100%" style={{ display: 'block' }}>
              {/* 坐标轴与 50% 辅助线 */}
              <line x1="44" y1="30" x2="44" y2="175" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="44" y1="175" x2="380" y2="175" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="44" y1="102.5" x2="380" y2="102.5" stroke="#f43f5e" strokeWidth="1" strokeDasharray="4 4" />
              <text x="38" y="34" textAnchor="end" fontSize="10" fill="#64748b">100%</text>
              <text x="38" y="106" textAnchor="end" fontSize="10" fill="#e11d48" fontWeight="700">50%</text>
              <text x="38" y="178" textAnchor="end" fontSize="10" fill="#64748b">0%</text>

              {/* X轴刻度 */}
              <text x="44" y="192" textAnchor="middle" fontSize="10" fill="#64748b">1人</text>
              <text x={x23} y="192" textAnchor="middle" fontSize="10" fill="#e11d48" fontWeight="700">23人</text>
              <text x={44 + (49 / 69) * 330} y="192" textAnchor="middle" fontSize="10" fill="#64748b">50人</text>
              <text x="374" y="192" textAnchor="middle" fontSize="10" fill="#64748b">70人</text>

              {/* 23人基准虚线 */}
              <line x1={x23} y1={y23} x2={x23} y2="175" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 3" />

              {/* 概率曲线 */}
              <path d={curvePath} fill="none" stroke="#2563eb" strokeWidth="2.8" />

              {/* 23人黄金标点 */}
              <circle cx={x23} cy={y23} r="4" fill="#f43f5e" />

              {/* 当前选定人数的高亮点 */}
              <line x1={currentX} y1={currentY} x2={currentX} y2="175" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="2 2" />
              <circle cx={currentX} cy={currentY} r="6" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
              <text
                x={currentX > 290 ? currentX - 10 : currentX + 10}
                y={currentY < 50 ? currentY + 18 : currentY - 10}
                textAnchor={currentX > 290 ? 'end' : 'start'}
                fontSize="11"
                fontWeight="800"
                fill="#1d4ed8"
              >
                {n}人: {(prob * 100).toFixed(1)}%
              </text>
            </svg>
          </div>

          {/* 右侧实时数值面板 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#fdf2f8', border: '1px solid #fbcfe8' }}>
              <div style={{ fontSize: '0.78rem', color: '#9d174d', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Cake size={14} /> 理论撞生日概率 P({n})
              </div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#db2777', fontFamily: 'var(--font-mono)' }}>
                {(prob * 100).toFixed(2)}%
              </div>
              <div style={{ fontSize: '0.75rem', color: '#831843' }}>
                全都不撞的概率仅剩：{((1 - prob) * 100).toFixed(2)}%
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#eff6ff', border: '1px solid #bfdbfe' }}>
              <div style={{ fontSize: '0.78rem', color: '#1e40af', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={14} /> 幕后两两握手配对数 C({n}, 2)
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#1d4ed8', fontFamily: 'var(--font-mono)' }}>
                {pairsCount.toLocaleString()} 对！
              </div>
              <div style={{ fontSize: '0.75rem', color: '#1e3a8a' }}>
                公式：{n} × {n - 1} ÷ 2 = {pairsCount} 次隐藏的生日碰撞机会
              </div>
            </div>

            {simTrials > 0 && (
              <div style={{ padding: '10px 14px', borderRadius: '10px', background: '#ecfdf5', border: '1px solid #a7f3d0', fontSize: '0.82rem', color: '#065f46' }}>
                🧪 实测统计：已随机抽样 <strong>{simTrials}</strong> 个班级，其中 <strong>{simHits}</strong> 个班撞了生日（实测频率 <strong>{((simHits / simTrials) * 100).toFixed(1)}%</strong>）
              </div>
            )}
          </div>
        </div>

        {/* 下半区：当前班级所有同学的随机生日卡片 */}
        <div
          style={{
            width: '100%',
            maxWidth: '720px',
            background: '#ffffff',
            borderRadius: '14px',
            border: '1px solid #e2e8f0',
            padding: '14px 16px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
              本次随机抽取的 {n} 名同学生日墙：
            </span>
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                padding: '3px 10px',
                borderRadius: '999px',
                background: duplicateDays.size > 0 ? '#fef2f2' : '#f1f5f9',
                color: duplicateDays.size > 0 ? '#dc2626' : '#475569',
                border: duplicateDays.size > 0 ? '1px solid #fca5a5' : '1px solid #cbd5e1',
              }}
            >
              {duplicateDays.size > 0
                ? `🎉 撞生日啦！发现 ${duplicateDays.size} 个重复日期（共 ${collisionCount} 对撞上）`
                : '本次恰好全员错开，点击“随机抽一个班”再试一次！'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
              maxHeight: '150px',
              overflowY: 'auto',
            }}
          >
            {sampleDays.map((dayIdx, i) => {
              const isDup = duplicateDays.has(dayIdx);
              return (
                <span
                  key={i}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '8px',
                    fontSize: '0.76rem',
                    fontWeight: isDup ? 800 : 500,
                    fontFamily: 'var(--font-mono)',
                    background: isDup ? '#fee2e2' : '#f8fafc',
                    color: isDup ? '#b91c1c' : '#475569',
                    border: isDup ? '1.5px solid #ef4444' : '1px solid #e2e8f0',
                  }}
                >
                  {isDup ? '🎂 ' : ''}
                  {formatDayOfYear(dayIdx)}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* 底部人数滑块 */}
      <div className={styles.sliderPanel}>
        <div className={styles.sliderGroup}>
          <span className={styles.sliderLabel}>教室总人数 n</span>
          <input
            type="range"
            min={2}
            max={70}
            step={1}
            value={n}
            onChange={(e) => handleNChange(Number(e.target.value))}
            className={styles.sliderInput}
          />
          <span className={styles.sliderValue}>{n} 人</span>
        </div>
      </div>
    </div>
  );
}
