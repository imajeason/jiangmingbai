'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ───────── types ───────── */

interface SceneConfig {
  id: string;
  label: string;
  topLabel: string;
  bottomLabel: string;
  topNames: string[];
  bottomNames: string[];
  topColors: string[];
  bottomColors: string[];
}

interface Pairing {
  t: number;
  b: number;
}

/* ───────── constants ───────── */

const SCENES: SceneConfig[] = [
  {
    id: 'clothes',
    label: '穿衣搭配',
    topLabel: '上衣',
    bottomLabel: '裤子',
    topNames: ['红T恤', '蓝衬衫', '绿卫衣'],
    bottomNames: ['黑裤', '蓝牛仔裤', '灰运动裤'],
    topColors: ['#ef4444', '#3b82f6', '#22c55e'],
    bottomColors: ['#1e293b', '#2563eb', '#6b7280'],
  },
  {
    id: 'breakfast',
    label: '早餐套餐',
    topLabel: '主食',
    bottomLabel: '饮品',
    topNames: ['面包', '包子', '煎饼'],
    bottomNames: ['牛奶', '豆浆', '橙汁', '咖啡'],
    topColors: ['#f59e0b', '#fb923c', '#d97706'],
    bottomColors: ['#e2e8f0', '#a16207', '#f97316', '#78350f'],
  },
];

const LINE_COLORS = [
  '#ef4444', '#3b82f6', '#22c55e', '#a855f7',
  '#f59e0b', '#ec4899', '#14b8a6', '#f97316',
];

const TOP_ICONS: string[][] = [
  ['👕', '👔', '🧥'],
  ['🍞', '🥟', '🥞'],
];

const BOTTOM_ICONS: string[][] = [
  ['👖', '👖', '👖'],
  ['🥛', '🥤', '🧃', '☕'],
];

/* ───────── layout helpers ───────── */

const SVG_W = 560;
const TOP_Y = 82;
const BOT_Y = 310;
const CARD_W = 74;
const CARD_H = 56;

function topX(i: number, n: number): number {
  const sp = Math.min(96, (SVG_W - 40) / n);
  return SVG_W / 2 + (i - (n - 1) / 2) * sp - CARD_W / 2;
}
function botX(i: number, n: number): number {
  const sp = Math.min(96, (SVG_W - 40) / n);
  return SVG_W / 2 + (i - (n - 1) / 2) * sp - CARD_W / 2;
}

/* ───────── component ───────── */

export default function CombinationsPairingLab() {
  const [sceneIdx, setSceneIdx] = useState<number>(0);
  const [topCount, setTopCount] = useState<number>(2);
  const [botCount, setBotCount] = useState<number>(3);
  const [selTop, setSelTop] = useState<number | null>(null);
  const [collected, setCollected] = useState<Pairing[]>([]);
  const [demoStep, setDemoStep] = useState<number>(-1); // -1=idle
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const scene = SCENES[sceneIdx];
  const tNames = scene.topNames.slice(0, topCount);
  const bNames = scene.bottomNames.slice(0, botCount);
  const total = topCount * botCount;
  const iconSet = sceneIdx === 0 ? 0 : 1;

  /* reset on scene / count change */
  useEffect(() => {
    setSelTop(null);
    setCollected([]);
    setDemoStep(-1);
    setIsPlaying(false);
  }, [sceneIdx, topCount, botCount]);

  /* auto-play demo */
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying && demoStep < total - 1) {
      timer = setTimeout(() => setDemoStep((p) => p + 1), 620);
    } else if (isPlaying && demoStep >= total - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, demoStep, total]);

  /* click handlers */
  const handleTopClick = useCallback((i: number) => {
    setSelTop((prev) => (prev === i ? null : i));
  }, []);

  const handleBotClick = useCallback(
    (j: number) => {
      if (selTop === null) return;
      const key: Pairing = { t: selTop, b: j };
      setCollected((prev) => {
        if (prev.some((p) => p.t === key.t && p.b === key.b)) return prev;
        return [...prev, key];
      });
    },
    [selTop],
  );

  const handleReset = () => {
    setSelTop(null);
    setCollected([]);
    setDemoStep(-1);
    setIsPlaying(false);
  };

  const startDemo = () => {
    if (demoStep >= total - 1) {
      setDemoStep(0);
    } else if (demoStep === -1) {
      setDemoStep(0);
    }
    setIsPlaying((p) => !p);
  };

  const stepNext = () => {
    setIsPlaying(false);
    if (demoStep >= total - 1) {
      setDemoStep(-1);
    } else {
      setDemoStep((p) => p + 1);
    }
  };

  /* demo line visibility */
  const isLineVisible = (ti: number, bi: number): boolean => {
    if (demoStep < 0) return false;
    const idx = ti * botCount + bi;
    return idx <= demoStep;
  };
  const currentTopIdx = Math.floor(Math.max(demoStep, 0) / botCount);

  /* ───────── render ───────── */

  return (
    <div className={styles.labContainer}>
      {/* toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>搭配问题实验室：有序枚举与乘法原理</span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#6d28d9',
              background: '#ede9fe',
              padding: '3px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            三年级上册 · 数学广角
          </span>
        </div>
        <div className={styles.labControls}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#6d28d9',
              background: '#ede9fe',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            核心方法：先固定一件，逐一搭配，不重不漏！
          </span>
        </div>
      </div>

      {/* main area */}
      <div style={{ display: 'flex', gap: '12px', flex: 1, minHeight: 0 }}>
        {/* SVG canvas */}
        <div className={styles.canvasWrapper} style={{ flex: 1, padding: '12px', position: 'relative' }}>
          <svg viewBox={`0 0 ${SVG_W} 400`} width="100%" height="400" style={{ maxWidth: `${SVG_W}px` }}>
            {/* ── demo lines (behind cards) ── */}
            {Array.from({ length: topCount }).map((_, ti) =>
              Array.from({ length: botCount }).map((_, bi) => {
                if (!isLineVisible(ti, bi)) return null;
                const x1 = topX(ti, topCount) + CARD_W / 2;
                const y1 = TOP_Y + CARD_H;
                const x2 = botX(bi, botCount) + CARD_W / 2;
                const y2 = BOT_Y;
                return (
                  <line
                    key={`dl-${ti}-${bi}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={LINE_COLORS[ti % LINE_COLORS.length]}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                );
              }),
            )}

            {/* ── user collected lines (behind cards) ── */}
            {collected.map((p, ci) => {
              const x1 = topX(p.t, topCount) + CARD_W / 2;
              const y1 = TOP_Y + CARD_H;
              const x2 = botX(p.b, botCount) + CARD_W / 2;
              const y2 = BOT_Y;
              return (
                <line
                  key={`ul-${ci}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#8b5cf6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              );
            })}

            {/* ── top row label ── */}
            <text x={SVG_W / 2} y={30} textAnchor="middle" fontSize="15" fontWeight="800" fill="#4c1d95">
              {scene.topLabel}（{topCount} 种）
            </text>

            {/* ── top cards ── */}
            {tNames.map((name, i) => {
              const x = topX(i, topCount);
              const isSel = selTop === i;
              const isDemoActive = demoStep >= 0 && currentTopIdx === i;
              return (
                <g
                  key={`tc-${i}`}
                  onClick={() => handleTopClick(i)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={x}
                    y={TOP_Y}
                    width={CARD_W}
                    height={CARD_H}
                    rx="10"
                    fill={isSel ? '#ede9fe' : '#ffffff'}
                    stroke={
                      isDemoActive
                        ? LINE_COLORS[i % LINE_COLORS.length]
                        : isSel
                          ? '#7c3aed'
                          : scene.topColors[i]
                    }
                    strokeWidth={isDemoActive || isSel ? 3 : 2}
                  />
                  <text x={x + CARD_W / 2} y={TOP_Y + 28} textAnchor="middle" fontSize="24">
                    {BOTTOM_ICONS[iconSet] && TOP_ICONS[iconSet][i]}
                  </text>
                  <text
                    x={x + CARD_W / 2}
                    y={TOP_Y + 48}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#334155"
                  >
                    {name}
                  </text>
                </g>
              );
            })}

            {/* ── bottom row label ── */}
            <text x={SVG_W / 2} y={BOT_Y - 10} textAnchor="middle" fontSize="15" fontWeight="800" fill="#4c1d95">
              {scene.bottomLabel}（{botCount} 种）
            </text>

            {/* ── bottom cards ── */}
            {bNames.map((name, i) => {
              const x = botX(i, botCount);
              return (
                <g
                  key={`bc-${i}`}
                  onClick={() => handleBotClick(i)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={x}
                    y={BOT_Y}
                    width={CARD_W}
                    height={CARD_H}
                    rx="10"
                    fill="#ffffff"
                    stroke={scene.bottomColors[i]}
                    strokeWidth="2"
                  />
                  <text x={x + CARD_W / 2} y={BOT_Y + 28} textAnchor="middle" fontSize="24">
                    {BOTTOM_ICONS[iconSet][i]}
                  </text>
                  <text
                    x={x + CARD_W / 2}
                    y={BOT_Y + 48}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#334155"
                  >
                    {name}
                  </text>
                </g>
              );
            })}

            {/* ── demo status banner ── */}
            {demoStep >= 0 && (
              <g>
                <rect x={SVG_W / 2 - 140} y={TOP_Y + CARD_H + 50} width="280" height="36" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                <text x={SVG_W / 2} y={TOP_Y + CARD_H + 74} textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
                  {`正在固定第 ${currentTopIdx + 1} 件${scene.topLabel}，逐一搭配…`}
                </text>
              </g>
            )}

            {/* ── formula banner ── */}
            <rect x={SVG_W / 2 - 180} y={365} width="360" height="30" rx="8" fill="#f0fdf4" stroke="#22c55e" strokeWidth="2" />
            <text x={SVG_W / 2} y={386} textAnchor="middle" fontSize="15" fontWeight="900" fill="#15803d">
              {`总搭配数 = ${topCount} × ${botCount} = ${total} 种`}
            </text>
          </svg>
        </div>

        {/* right panel: collection list */}
        <div
          style={{
            width: '200px',
            flexShrink: 0,
            background: '#faf5ff',
            border: '2px solid #c4b5fd',
            borderRadius: '12px',
            padding: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            overflow: 'hidden',
          }}
        >
          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#5b21b6' }}>
            <CheckCircle2 size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            已收集搭配（{collected.length} / {total}）
          </div>

          {/* progress bar */}
          <div style={{ height: '6px', background: '#e9d5ff', borderRadius: '3px', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${(collected.length / total) * 100}%`,
                background: collected.length === total ? '#22c55e' : '#8b5cf6',
                borderRadius: '3px',
                transition: 'width 0.3s ease',
              }}
            />
          </div>

          {/* list */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {collected.map((p, ci) => (
              <div
                key={ci}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#334155',
                  background: '#ffffff',
                  border: '1px solid #e9d5ff',
                  borderRadius: '6px',
                  padding: '4px 8px',
                }}
              >
                {tNames[p.t]} + {bNames[p.b]}
              </div>
            ))}
            {collected.length === 0 && (
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center', marginTop: '20px' }}>
                点击上排和下排各一件
                <br />
                即可收集搭配
              </div>
            )}
          </div>

          {/* completion message */}
          {collected.length === total && (
            <div
              style={{
                background: '#dcfce7',
                border: '2px solid #22c55e',
                borderRadius: '8px',
                padding: '8px',
                textAlign: 'center',
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#15803d',
              }}
            >
              🎉 全部收集完毕！
              <br />
              {topCount} × {botCount} = {total} 种搭配
            </div>
          )}

          {/* hint */}
          {selTop === null && collected.length === 0 && (
            <div style={{ fontSize: '0.7rem', color: '#7c3aed', textAlign: 'center' }}>
              💡 先点一件{scene.topLabel}，再点{scene.bottomLabel}
            </div>
          )}
        </div>
      </div>

      {/* bottom controls */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* scene selector + count sliders */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              场景选择：
            </span>
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                className={`${styles.controlBtn} ${sceneIdx === idx ? styles.controlBtnActive : ''}`}
                onClick={() => setSceneIdx(idx)}
                style={{ fontSize: '0.78rem' }}
              >
                {s.label}
              </button>
            ))}

            <div className={styles.sliderGroup} style={{ marginLeft: '12px' }}>
              <span className={styles.sliderLabel}>
                {scene.topLabel}数量：{topCount}
              </span>
              <input
                className={styles.sliderInput}
                type="range"
                min={2}
                max={4}
                value={topCount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTopCount(Number(e.target.value))}
              />
            </div>

            <div className={styles.sliderGroup}>
              <span className={styles.sliderLabel}>
                {scene.bottomLabel}数量：{botCount}
              </span>
              <input
                className={styles.sliderInput}
                type="range"
                min={2}
                max={4}
                value={botCount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBotCount(Number(e.target.value))}
              />
            </div>
          </div>

          {/* playback controls */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={startDemo}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停演示' : demoStep >= total - 1 ? '重新演示' : '有序连线演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={stepNext}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>
                  {demoStep < 0 ? '开始步进' : demoStep >= total - 1 ? '重置连线' : `下一步 (${demoStep + 2} / ${total})`}
                </span>
                <ChevronRight size={14} />
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重置全部"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* formula summary */}
            <div
              style={{
                fontSize: '0.85rem',
                fontWeight: 800,
                color: '#15803d',
                background: '#f0fdf4',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: '2px solid #86efac',
              }}
            >
              {scene.topLabel}种数 × {scene.bottomLabel}种数 = {topCount} × {botCount} = {total} 种搭配
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}