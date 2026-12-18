'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const SPEED_PRESETS: { k: number; label: string; color: string }[] = [
  { k: 40, label: 'k = 40 km/h', color: '#3b82f6' },
  { k: 60, label: 'k = 60 km/h', color: '#f59e0b' },
  { k: 80, label: 'k = 80 km/h', color: '#10b981' },
];

export default function DirectProportionLab() {
  const [speedIndex, setSpeedIndex] = useState<number>(0);
  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const k = SPEED_PRESETS[speedIndex].k;
  const color = SPEED_PRESETS[speedIndex].color;
  const distance = Math.round(k * time * 10) / 10;

  // Animation loop
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setTime((prev) => {
          const next = prev + 0.02;
          if (next >= 5) {
            setIsPlaying(false);
            return 5;
          }
          return Math.round(next * 100) / 100;
        });
      }, 30);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setTime(0);
  }, []);

  const handleSpeedChange = (idx: number) => {
    setSpeedIndex(idx);
    setIsPlaying(false);
    setTime(0);
  };

  // SVG coordinate mapping for the graph
  const graphX = 320;
  const graphY = 40;
  const graphW = 360;
  const graphH = 280;
  const padL = 50;
  const padB = 40;

  const toSvgX = (t: number): number => graphX + padL + (t / 5) * (graphW - padL - 20);
  const toSvgY = (s: number): number => graphY + graphH - padB - (s / 400) * (graphH - padB - 20);

  // Generate data points up to current time
  const dataPoints: { t: number; s: number }[] = [];
  for (let i = 1; i <= 5; i++) {
    if (time >= i) {
      dataPoints.push({ t: i, s: k * i });
    }
  }

  // Car position on road (0 to 1 mapped to road width)
  const carProgress = time / 5;
  const roadStartX = 30;
  const roadEndX = 280;
  const carX = roadStartX + carProgress * (roadEndX - roadStartX);

  return (
    <div className={styles.labContainer}>
      {/* Top toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>正比例实验室：匀速行驶与过原点直线</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontWeight: 600 }}>
            六年级下册 · 正比例
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '4px 10px', borderRadius: '9999px' }}>
            核心：路程 ÷ 时间 = 速度（比值一定 → 图像过原点直线）
          </span>
        </div>
      </div>

      {/* Main SVG canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '16px' }}>
        <svg viewBox="0 0 720 430" width="100%" height="430" style={{ maxWidth: '720px' }}>
          <defs>
            <linearGradient id="dpRoad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <marker id="dpArrowHead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#334155" />
            </marker>
          </defs>

          {/* === LEFT: Road with car === */}
          <g transform="translate(0, 20)">
            <text x="155" y="16" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
              🚗 匀速行驶模拟
            </text>

            {/* Road */}
            <rect x={roadStartX - 10} y="70" width={roadEndX - roadStartX + 60} height="36" rx="4" fill="url(#dpRoad)" />
            {/* Road markings */}
            {Array.from({ length: 8 }).map((_, i) => (
              <rect key={i} x={roadStartX + 10 + i * 35} y="86" width="20" height="4" rx="2" fill="#fbbf24" />
            ))}

            {/* Start/End markers */}
            <text x={roadStartX} y="125" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">起点 0km</text>
            <text x={roadEndX + 30} y="125" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">{k * 5}km</text>

            {/* Car */}
            <g transform={`translate(${carX}, 62)`}>
              {/* Car body */}
              <rect x="-18" y="4" width="36" height="18" rx="6" fill={color} />
              <rect x="-12" y="-2" width="20" height="12" rx="4" fill={color} opacity="0.8" />
              {/* Windows */}
              <rect x="-9" y="0" width="7" height="7" rx="1.5" fill="#bfdbfe" />
              <rect x="1" y="0" width="7" height="7" rx="1.5" fill="#bfdbfe" />
              {/* Wheels */}
              <circle cx="-10" cy="24" r="5" fill="#1e293b" />
              <circle cx="10" cy="24" r="5" fill="#1e293b" />
              <circle cx="-10" cy="24" r="2.5" fill="#64748b" />
              <circle cx="10" cy="24" r="2.5" fill="#64748b" />
            </g>

            {/* Distance info */}
            <rect x="30" y="140" width="240" height="80" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="150" y="162" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
              实时数据
            </text>
            <text x="150" y="184" textAnchor="middle" fontSize="14" fontWeight="900" fill={color} fontFamily="monospace">
              {`时间 t = ${time.toFixed(2)} 小时`}
            </text>
            <text x="150" y="206" textAnchor="middle" fontSize="14" fontWeight="900" fill="#dc2626" fontFamily="monospace">
              {`路程 s = ${distance.toFixed(1)} 千米`}
            </text>
          </g>

          {/* === RIGHT: Coordinate system === */}
          <g transform={`translate(${graphX}, ${graphY})`}>
            <text x={graphW / 2} y="16" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
              📈 路程-时间图像
            </text>

            {/* Axes */}
            <line x1={padL} y1={graphH - padB} x2={graphW - 10} y2={graphH - padB} stroke="#334155" strokeWidth="2" markerEnd="url(#dpArrowHead)" />
            <line x1={padL} y1={graphH - padB} x2={padL} y2="30" stroke="#334155" strokeWidth="2" markerEnd="url(#dpArrowHead)" />

            {/* Axis labels */}
            <text x={graphW - 15} y={graphH - padB + 18} textAnchor="end" fontSize="11" fontWeight="700" fill="#334155">时间(h)</text>
            <text x={padL - 8} y="28" textAnchor="end" fontSize="11" fontWeight="700" fill="#334155">路程(km)</text>

            {/* X-axis ticks */}
            {[0, 1, 2, 3, 4, 5].map((t) => (
              <g key={`xt${t}`}>
                <line x1={toSvgX(t)} y1={graphH - padB} x2={toSvgX(t)} y2={graphH - padB + 5} stroke="#334155" strokeWidth="1.5" />
                <text x={toSvgX(t)} y={graphH - padB + 18} textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">{t}</text>
              </g>
            ))}

            {/* Y-axis ticks */}
            {[0, 100, 200, 300, 400].map((s) => (
              <g key={`yt${s}`}>
                <line x1={padL - 5} y1={toSvgY(s)} x2={padL} y2={toSvgY(s)} stroke="#334155" strokeWidth="1.5" />
                <text x={padL - 8} y={toSvgY(s) + 4} textAnchor="end" fontSize="10" fontWeight="600" fill="#64748b">{s}</text>
                {/* Grid line */}
                {s > 0 && (
                  <line x1={padL} y1={toSvgY(s)} x2={graphW - 10} y2={toSvgY(s)} stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="3 3" />
                )}
              </g>
            ))}

            {/* The line from origin to current position */}
            {time > 0 && (
              <line
                x1={toSvgX(0)}
                y1={toSvgY(0)}
                x2={toSvgX(time)}
                y2={toSvgY(Math.min(distance, 400))}
                stroke={color}
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}

            {/* Data points at integer hours */}
            {dataPoints.map((pt) => (
              <g key={`dp${pt.t}`}>
                <circle cx={toSvgX(pt.t)} cy={toSvgY(Math.min(pt.s, 400))} r="5" fill={color} stroke="#fff" strokeWidth="2" />
                <text x={toSvgX(pt.t) + 8} y={toSvgY(Math.min(pt.s, 400)) - 6} fontSize="10" fontWeight="700" fill={color}>
                  {`(${pt.t}, ${pt.s})`}
                </text>
              </g>
            ))}

            {/* Origin marker */}
            <circle cx={toSvgX(0)} cy={toSvgY(0)} r="4" fill="#dc2626" stroke="#fff" strokeWidth="1.5" />
            <text x={toSvgX(0) + 8} y={toSvgY(0) + 14} fontSize="10" fontWeight="700" fill="#dc2626">(0, 0)</text>

            {/* Current point indicator */}
            {time > 0 && time < 5 && (
              <circle cx={toSvgX(time)} cy={toSvgY(Math.min(distance, 400))} r="6" fill="none" stroke={color} strokeWidth="2.5">
                <animate attributeName="r" values="6;10;6" dur="1s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.4;1" dur="1s" repeatCount="indefinite" />
              </circle>
            )}
          </g>

          {/* === BOTTOM: Ratio table === */}
          <g transform="translate(30, 320)">
            <rect x="0" y="0" width="660" height="95" rx="10" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
            <text x="330" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill="#166534">
              📊 比值验证表：路程 ÷ 时间 = 速度（一定）
            </text>

            {/* Table header */}
            <text x="80" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">时间(h)</text>
            <text x="200" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">路程(km)</text>
            <text x="340" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">路程÷时间</text>
            <text x="500" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">结论</text>

            {/* Data rows */}
            {[1, 2, 3].map((row) => {
              const t = row;
              const s = k * t;
              const show = time >= t;
              return (
                <g key={`row${t}`}>
                  <text x="80" y={60 + row * 12} textAnchor="middle" fontSize="11" fontWeight="700" fill={show ? '#334155' : '#cbd5e1'} fontFamily="monospace">
                    {t}
                  </text>
                  <text x="200" y={60 + row * 12} textAnchor="middle" fontSize="11" fontWeight="700" fill={show ? '#334155' : '#cbd5e1'} fontFamily="monospace">
                    {show ? s : '?'}
                  </text>
                  <text x="340" y={60 + row * 12} textAnchor="middle" fontSize="11" fontWeight="700" fill={show ? '#166534' : '#cbd5e1'} fontFamily="monospace">
                    {show ? `${s}/${t} = ${k}` : '?'}
                  </text>
                  <text x="500" y={60 + row * 12} textAnchor="middle" fontSize="11" fontWeight="700" fill={show ? '#166534' : '#cbd5e1'}>
                    {show ? `比值 = ${k} ✓` : '...'}
                  </text>
                </g>
              );
            })}

            {/* Conclusion */}
            <text x="330" y="90" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
              {time >= 1 ? `比值一定(${k}) → s = ${k}t 是正比例 → 图像必过原点(0,0)且为直线！` : '拖动时间滑块或点击播放，观察数据规律...'}
            </text>
          </g>

          {/* Completion badge */}
          {time >= 5 && (
            <g transform="translate(620, 380)">
              <CheckCircle2 size={24} color="#16a34a" />
            </g>
          )}
        </svg>
      </div>

      {/* Controls panel */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Speed selection */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>选择速度：</span>
            {SPEED_PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${speedIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => handleSpeedChange(idx)}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Time slider */}
          <div className={styles.sliderGroup}>
            <label className={styles.sliderLabel}>
              时间 t（小时）：
              <span className={styles.sliderValue}>{time.toFixed(2)} h → 路程 {distance.toFixed(1)} km</span>
            </label>
            <input
              className={styles.sliderInput}
              type="range"
              min="0"
              max="5"
              step="0.01"
              value={time}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setIsPlaying(false);
                setTime(parseFloat(e.target.value));
              }}
            />
          </div>

          {/* Play/Reset controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                if (time >= 5) setTime(0);
                setIsPlaying(!isPlaying);
              }}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isPlaying ? '暂停' : '一键驾驶'}</span>
            </button>

            <button
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
              title="重置"
            >
              <RotateCcw size={14} />
              <span>重置</span>
            </button>

            <span style={{ fontSize: '0.75rem', color: '#64748b', marginLeft: '8px' }}>
              当前速度 k = {k} km/h，路程 s = {k} × t
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}