'use client';

import React, { useState } from 'react';
import { Sparkles, CalendarDays, Info } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const WEEKDAY_NAMES = ['日', '一', '二', '三', '四', '五', '六'];
const MONTH_DAYS_BASE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function getDaysInMonth(month: number, isLeap: boolean): number {
  if (month === 2) return isLeap ? 29 : 28;
  return MONTH_DAYS_BASE[month - 1];
}

export default function CalendarDesignerLab() {
  const [month, setMonth] = useState(3);
  const [isLeap, setIsLeap] = useState(false);
  const [startDay, setStartDay] = useState(0); // 0=Sunday

  const daysInMonth = getDaysInMonth(month, isLeap);
  const totalCells = Math.ceil((startDay + daysInMonth) / 7) * 7;
  const rows = Math.max(4, Math.ceil(totalCells / 7));

  // Next month 1st weekday calculation
  const remainder = (daysInMonth + startDay) % 7;
  const nextStartDay = remainder === 0 ? 0 : remainder;
  const nextWeekdayName = WEEKDAY_NAMES[nextStartDay];

  const getMonthType = (m: number): string => {
    if (m === 2) return isLeap ? '闰年2月·29天' : '平年2月·28天';
    const bigMonths = [1, 3, 5, 7, 8, 10, 12];
    return bigMonths.includes(m) ? '大月·31天' : '小月·30天';
  };

  const cellW = 60;
  const cellH = 48;
  const headerH = 66;
  const svgW = 7 * cellW + 20;
  const svgH = headerH + rows * cellH + 10;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 520, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>年历设计师 · 月历工坊</span>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, alignItems: 'center' }}>
        <label style={{ fontSize: 13, color: '#374151', fontWeight: 600 }}>月份：</label>
        <select value={month} onChange={e => setMonth(Number(e.target.value))} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 13 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>{i + 1}月</option>
          ))}
        </select>

        <label style={{ fontSize: 13, color: '#374151', fontWeight: 600, marginLeft: 8 }}>年份：</label>
        <button onClick={() => setIsLeap(!isLeap)} style={{ padding: '4px 12px', borderRadius: 6, border: 'none', background: isLeap ? '#dbeafe' : '#fef3c7', color: isLeap ? '#1d4ed8' : '#92400e', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
          {isLeap ? '闰年 ✓' : '平年'}
        </button>

        <label style={{ fontSize: 13, color: '#374151', fontWeight: 600, marginLeft: 8 }}>1日是：</label>
        <select value={startDay} onChange={e => setStartDay(Number(e.target.value))} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 13 }}>
          {WEEKDAY_NAMES.map((n, i) => (
            <option key={i} value={i}>星期{n}</option>
          ))}
        </select>
      </div>

      {/* SVG Calendar */}
      <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" style={{ maxHeight: 360, display: 'block', margin: '0 auto' }}>
        {/* Title */}
        <text x={svgW / 2} y={20} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">
          {month}月 ({getMonthType(month)})
        </text>

        {/* Weekday headers */}
        {WEEKDAY_NAMES.map((name, i) => (
          <g key={`hdr-${i}`}>
            <rect x={10 + i * cellW} y={32} width={cellW - 4} height={26} rx={5} fill={i === 0 || i === 6 ? '#fed7aa' : '#e0e7ff'} />
            <text x={10 + i * cellW + (cellW - 4) / 2} y={50} textAnchor="middle" fontSize={13} fontWeight={600} fill={i === 0 || i === 6 ? '#c2410c' : '#3730a3'}>
              {name}
            </text>
          </g>
        ))}

        {/* Calendar grid */}
        {Array.from({ length: rows * 7 }, (_, idx) => {
          const row = Math.floor(idx / 7);
          const col = idx % 7;
          const dayNum = idx - startDay + 1;
          const x = 10 + col * cellW;
          const y = headerH + row * cellH;
          const isWeekend = col === 0 || col === 6;
          const isValid = dayNum >= 1 && dayNum <= daysInMonth;

          let bgColor = '#f9fafb';
          if (isValid) {
            bgColor = isWeekend ? '#fff7ed' : '#eff6ff';
          } else if (dayNum < 1) {
            bgColor = '#f3f4f6';
          }

          return (
            <g key={`cell-${idx}`}>
              <rect x={x} y={y} width={cellW - 4} height={cellH - 4} rx={6} fill={bgColor} stroke={isValid ? (isWeekend ? '#fb923c' : '#93c5fd') : '#e5e7eb'} strokeWidth={1.5} />
              {isValid && (
                <text x={x + (cellW - 4) / 2} y={y + (cellH - 4) / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={isWeekend ? '#c2410c' : '#1e40af'}>
                  {dayNum}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Info badge */}
      <div className={styles.labBadge} style={{ marginTop: 12, padding: '8px 12px', background: '#fef9c3', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
        <CalendarDays size={16} color="#a16207" />
        <span style={{ fontSize: 12, color: '#854d0e' }}>{month}月共 {daysInMonth} 天，{getMonthType(month)}</span>
      </div>

      {/* Calculation card */}
      <div style={{ marginTop: 12, padding: '12px 14px', background: '#f0fdf4', borderRadius: 10, border: '1px solid #bbf7d0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Info size={15} color="#166534" />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#166534' }}>下个月1日是星期几？</span>
        </div>
        <div style={{ fontSize: 13, color: '#1a5632', lineHeight: 1.8 }}>
          <p style={{ margin: 0 }}>推算方法：本月1日(星期{WEEKDAY_NAMES[startDay]}) + {daysInMonth}天 = 下月1日</p>
          <p style={{ margin: '4px 0', fontFamily: 'monospace', background: '#dcfce7', padding: '6px 10px', borderRadius: 6 }}>
            ({startDay} + {daysInMonth}) ÷ 7 = {Math.floor((startDay + daysInMonth) / 7)} 余 {remainder}
          </p>
          <p style={{ margin: 0, fontWeight: 600 }}>
            余数 = {remainder} → 下月1日是 <span style={{ color: '#dc2626', fontSize: 15 }}>星期{nextWeekdayName}</span>
          </p>
        </div>
      </div>
    </div>
  );
}