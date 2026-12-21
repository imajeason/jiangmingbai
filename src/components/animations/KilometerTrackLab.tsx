'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function KilometerTrackLab() {
  const [meters, setMeters] = useState(400);
  const laps = meters / 400;
  const fullLaps = Math.floor(meters / 400);
  const frac = (meters % 400) / 400;

  const cx = 210;
  const cy = 186;
  const rx = 152;
  const ry = 88;

  const pos = (f: number) => ({
    x: cx + rx * Math.cos(-Math.PI / 2 + f * 2 * Math.PI),
    y: cy + ry * Math.sin(-Math.PI / 2 + f * 2 * Math.PI),
  });
  const runner = pos(frac);
  const isOneKm = meters >= 1000;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#16a34a" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#166534' }}>千米的认识 · 400米标准操场跑道实验室</span>
        <button className={styles.controlBtn} onClick={() => setMeters(0)}>
          <RotateCcw size={14} /> 回到起点
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', borderRadius: 12 }}>
          <defs>
            <marker id="kmArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
            </marker>
          </defs>
          <rect width={720} height={420} rx={12} fill="#f0fdf4" />

          {/* Left: 400m track */}
          <text x={cx} y={32} textAnchor="middle" fontSize={15} fontWeight={800} fill="#166534">
            🏟️ 学校 400 米标准操场跑道（2 圈半 = 1 千米）
          </text>
          <ellipse cx={cx} cy={cy} rx={rx + 26} ry={ry + 26} fill="#bbf7d0" stroke="#86efac" strokeWidth={1.5} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#c2410c" strokeWidth={24} opacity={0.85} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#ffffff" strokeWidth={1.4} strokeDasharray="6 6" />
          <ellipse cx={cx} cy={cy} rx={rx - 14} ry={ry - 14} fill="#86efac" stroke="#22c55e" strokeWidth={1.5} />

          {/* 4 quarter markers: 0/400m (top), 100m (right), 200m (bottom), 300m (left) */}
          <line x1={cx} y1={cy - ry - 12} x2={cx} y2={cy - ry + 12} stroke="#ffffff" strokeWidth={3.5} />
          <text x={cx} y={cy - ry - 18} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#dc2626">
            🚩 起点 (0m / 400m)
          </text>
          <text x={cx + rx + 18} y={cy + 4} textAnchor="start" fontSize={10.5} fontWeight={700} fill="#9a3412">
            100m
          </text>
          <text x={cx} y={cy + ry + 24} textAnchor="middle" fontSize={11} fontWeight={700} fill="#9a3412">
            200m（半圈）
          </text>
          <text x={cx - rx - 18} y={cy + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill="#9a3412">
            300m
          </text>

          {/* Center readout */}
          <text x={cx} y={cy + 2} textAnchor="middle" fontSize={28} fontWeight={900} fill={isOneKm ? '#15803d' : '#1e3a8a'}>
            {`${meters} 米`}
          </text>
          <text x={cx} y={cy + 26} textAnchor="middle" fontSize={13} fontWeight={700} fill="#166534">
            {isOneKm ? '🎉 = 1 千米 (1 km)！' : `已跑 ${laps.toFixed(2)} 圈（满 ${fullLaps} 整圈）`}
          </text>

          {/* Runner avatar */}
          <g transform={`translate(${runner.x}, ${runner.y})`}>
            <circle r={15} fill="#f59e0b" stroke="#ffffff" strokeWidth={2.5} />
            <text textAnchor="middle" dy={5} fontSize={15}>
              🏃
            </text>
          </g>

          {/* 2.5-lap breakdown bar under track */}
          <rect x={24} y={322} width={372} height={82} rx={12} fill="#ffffff" stroke="#86efac" strokeWidth={1.6} />
          <text x={210} y={344} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#166534">
            1 千米拆解：第 1 圈 (400m) + 第 2 圈 (400m) + 半圈 (200m)
          </text>
          {/* Segment 1: 0..400 */}
          <rect x={38} y={356} width={136} height={32} rx={7} fill={meters >= 400 ? '#22c55e' : '#e2e8f0'} />
          <text x={106} y={376} textAnchor="middle" fontSize={12} fontWeight={800} fill={meters >= 400 ? '#ffffff' : '#64748b'}>
            第1圈 400m
          </text>
          {/* Segment 2: 400..800 */}
          <rect x={180} y={356} width={136} height={32} rx={7} fill={meters >= 800 ? '#22c55e' : '#e2e8f0'} />
          <text x={248} y={376} textAnchor="middle" fontSize={12} fontWeight={800} fill={meters >= 800 ? '#ffffff' : '#64748b'}>
            第2圈 400m
          </text>
          {/* Segment 3: 800..1000 */}
          <rect x={322} y={356} width={62} height={32} rx={7} fill={meters >= 1000 ? '#f59e0b' : '#e2e8f0'} />
          <text x={353} y={376} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={meters >= 1000 ? '#ffffff' : '#64748b'}>
            200m
          </text>

          {/* Right panels */}
          <rect
            x={414}
            y={16}
            width={290}
            height={98}
            rx={12}
            fill="#ffffff"
            stroke={isOneKm ? '#22c55e' : '#cbd5e1'}
            strokeWidth={isOneKm ? 2.4 : 1.5}
          />
          <text x={432} y={40} fontSize={13.5} fontWeight={800} fill="#1e293b">
            📏 实时里程表
          </text>
          <text x={432} y={68} fontSize={17} fontWeight={900} fill={isOneKm ? '#15803d' : '#1d4ed8'}>
            {`已跑 ${meters} 米（= ${laps.toFixed(2)} 圈）`}
          </text>
          <text x={432} y={96} fontSize={13} fontWeight={800} fill={isOneKm ? '#16a34a' : '#64748b'}>
            {isOneKm ? '🎉 1000 米 = 1 千米 (1 km) 达标！' : `再跑 ${1000 - meters} 米就凑满 1 千米！`}
          </text>

          {/* 5-step length ladder */}
          <rect x={414} y={128} width={290} height={164} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
          <text x={432} y={152} fontSize={13.5} fontWeight={800} fill="#1e293b">
            📐 长度单位五级进率梯
          </text>
          {['mm', 'cm', 'dm', 'm', 'km'].map((u, i) => {
            const bx = 426 + i * 54;
            return (
              <g key={u}>
                <rect
                  x={bx}
                  y={168}
                  width={38}
                  height={28}
                  rx={6}
                  fill={i === 4 ? '#dcfce7' : i === 3 ? '#dbeafe' : '#f1f5f9'}
                  stroke={i === 4 ? '#16a34a' : '#94a3b8'}
                  strokeWidth={1.5}
                />
                <text x={bx + 19} y={187} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e293b">
                  {u}
                </text>
                {i < 4 && (
                  <>
                    <line x1={bx + 38} y1={182} x2={bx + 54} y2={182} stroke="#94a3b8" strokeWidth={1.4} markerEnd="url(#kmArrow)" />
                    <text x={bx + 46} y={175} textAnchor="middle" fontSize={9.5} fill={i === 3 ? '#dc2626' : '#64748b'} fontWeight={i === 3 ? 800 : 600}>
                      {i === 3 ? '1000' : '10'}
                    </text>
                  </>
                )}
              </g>
            );
          })}
          <rect x={426} y={208} width={266} height={32} rx={8} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.4} />
          <text x={559} y={229} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#dc2626">
            ⚠️ 易错警报：米 → 千米 进率是 1000，不是 10！
          </text>
          <text x={432} y={262} fontSize={12} fontWeight={700} fill="#475569">
            1 km = 1000 m ｜ 3千米500米 = 3500米
          </text>
          <text x={432} y={281} fontSize={11.5} fill="#64748b">
            mm—(10)—cm—(10)—dm—(10)—m—(1000)—km
          </text>

          {/* Travel time card */}
          <rect x={414} y={306} width={290} height={98} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
          <text x={432} y={329} fontSize={13.5} fontWeight={800} fill="#1e293b">
            ⏱️ 走完 1 千米（1 公里）大约要多久？
          </text>
          <rect x={426} y={342} width={84} height={48} rx={8} fill="#eff6ff" />
          <text x={468} y={361} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e40af">
            🚶 步行
          </text>
          <text x={468} y={380} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#2563eb">
            约 15 分
          </text>
          <rect x={517} y={342} width={84} height={48} rx={8} fill="#f0fdf4" />
          <text x={559} y={361} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#166534">
            🚲 骑车
          </text>
          <text x={559} y={380} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#16a34a">
            约 5 分
          </text>
          <rect x={608} y={342} width={84} height={48} rx={8} fill="#fef3c7" />
          <text x={650} y={361} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#92400e">
            🚄 高铁
          </text>
          <text x={650} y={380} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#d97706">
            约 12 秒
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          <button className={styles.controlBtn} onClick={() => setMeters((m) => Math.min(1000, m + 100))} disabled={isOneKm}>
            +100米
          </button>
          <button className={styles.controlBtn} onClick={() => setMeters((m) => Math.min(1000, m + 200))} disabled={isOneKm}>
            +200米（半圈）
          </button>
          <button className={styles.controlBtn} onClick={() => setMeters((m) => Math.min(1000, m + 400))} disabled={isOneKm}>
            +400米（1圈）
          </button>
          <button
            className={`${styles.controlBtn} ${isOneKm ? styles.controlBtnActive : ''}`}
            onClick={() => setMeters(1000)}
          >
            ✨ 一键跑满 2 圈半 = 1 千米
          </button>
          <button className={styles.controlBtn} onClick={() => setMeters(0)}>
            回到起点
          </button>
        </div>
      </div>
    </div>
  );
}
