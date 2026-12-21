'use client';

import React, { useState } from 'react';
import { Sparkles, Clock, Moon, Sun } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Activity {
  id: number;
  name: string;
  startHour: number;
  startMin: number;
  endHour: number;
  endMin: number;
  color: string;
}

const activities: Activity[] = [
  { id: 1, name: '起床', startHour: 6, startMin: 30, endHour: 7, endMin: 0, color: '#f97316' },
  { id: 2, name: '早读', startHour: 7, startMin: 0, endHour: 8, endMin: 0, color: '#eab308' },
  { id: 3, name: '上课', startHour: 8, startMin: 0, endHour: 12, endMin: 0, color: '#22c55e' },
  { id: 4, name: '午休', startHour: 12, startMin: 0, endHour: 14, endMin: 0, color: '#3b82f6' },
  { id: 5, name: '放学', startHour: 16, startMin: 0, endHour: 17, endMin: 30, color: '#a855f7' },
  { id: 6, name: '晚饭', startHour: 17, startMin: 30, endHour: 19, endMin: 0, color: '#ec4899' },
  { id: 7, name: '睡觉', startHour: 21, startMin: 0, endHour: 6, endMin: 30, color: '#6366f1' },
];

function formatTime(hour: number, min: number, is24h: boolean): string {
  if (is24h) {
    return `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
  } else {
    const period = hour >= 18 ? '晚上' : hour > 12 ? '下午' : hour === 12 ? '中午' : '上午';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${period} ${displayHour}:${min.toString().padStart(2, '0')}`;
  }
}

function calcDuration(start: Activity): number {
  let startTotal = start.startHour * 60 + start.startMin;
  let endTotal = start.endHour * 60 + start.endMin;
  if (endTotal < startTotal) endTotal += 24 * 60;
  return endTotal - startTotal;
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0 && m > 0) return `${h}小时${m}分钟`;
  if (h > 0) return `${h}小时`;
  return `${m}分钟`;
}

export default function DailyScheduleLab() {
  const [is24h, setIs24h] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(3);

  const selected = activities.find((a) => a.id === selectedId) || null;
  const sleepActivity = activities.find((a) => a.name === '睡觉')!;
  const sleepMinutes = calcDuration(sleepActivity);
  const sleepHours = sleepMinutes / 60;

  const timelineStart = 6;
  const timelineEnd = 24;
  const totalSpan = timelineEnd - timelineStart;

  function getBarPosition(act: Activity) {
    const s = act.startHour + act.startMin / 60;
    let e = act.endHour + act.endMin / 60;
    if (e <= s) e = timelineEnd; // 跨午夜活动在当日时间轴截断至24:00
    const left = ((s - timelineStart) / totalSpan) * 100;
    const width = ((e - s) / totalSpan) * 100;
    return { left: Math.max(0, left), width: Math.min(100 - Math.max(0, left), width) };
  }

  return (
    <div className={styles.labContainer} style={{ padding: 20, maxWidth: 700, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>我的一天作息时间轴实验室</span>
      </div>

      {/* 计时法切换 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <button
          onClick={() => setIs24h(true)}
          style={{
            padding: '6px 14px', borderRadius: 8, border: is24h ? '2px solid #2563eb' : '2px solid #d1d5db',
            background: is24h ? '#dbeafe' : '#fff', fontWeight: 600, cursor: 'pointer', fontSize: 14,
          }}
        >
          <Clock size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          24时计时法
        </button>
        <button
          onClick={() => setIs24h(false)}
          style={{
            padding: '6px 14px', borderRadius: 8, border: !is24h ? '2px solid #f97316' : '2px solid #d1d5db',
            background: !is24h ? '#fff7ed' : '#fff', fontWeight: 600, cursor: 'pointer', fontSize: 14,
          }}
        >
          <Sun size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          12时普通计时法
        </button>
      </div>

      {/* SVG 时间轴 */}
      <svg viewBox="0 0 700 320" width="100%" style={{ maxHeight: 360, display: 'block', margin: '0 auto' }}>
        {/* 时间轴底线 */}
        <line x1="40" y1="280" x2="660" y2="280" stroke="#94a3b8" strokeWidth="2" />
        {/* 刻度 */}
        {Array.from({ length: 19 }, (_, i) => {
          const hour = timelineStart + i;
          const x = 40 + (i / totalSpan) * 620;
          return (
            <g key={hour}>
              <line x1={x} y1="275" x2={x} y2="285" stroke="#64748b" strokeWidth="1.5" />
              <text x={x} y="300" textAnchor="middle" fontSize="11" fill="#475569">{hour}:00</text>
            </g>
          );
        })}

        {/* 活动条 */}
        {activities.map((act) => {
          const pos = getBarPosition(act);
          const barX = 40 + (pos.left / 100) * 620;
          const barW = Math.max(8, (pos.width / 100) * 620);
          const isSelected = selectedId === act.id;
          return (
            <g key={act.id} onClick={() => setSelectedId(act.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={barX} y={isSelected ? 180 : 200} width={barW} height={isSelected ? 50 : 36} rx="6"
                fill={act.color} opacity={isSelected ? 1 : 0.75}
                stroke={isSelected ? '#1e293b' : 'none'} strokeWidth={isSelected ? 2 : 0}
              />
              <text
                x={barX + barW / 2} y={isSelected ? 210 : 222} textAnchor="middle"
                fontSize="12" fontWeight={isSelected ? 700 : 500} fill="#fff"
              >
                {act.name}
              </text>
            </g>
          );
        })}

        {/* 选中详情 */}
        {selected && (
          <g>
            <rect x="120" y="40" width="460" height="110" rx="12" fill="#f0f9ff" stroke="#2563eb" strokeWidth="2" />
            <text x="350" y="68" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e3a8a">
              📋 {selected.name} 时段详情
            </text>
            <text x="200" y="98" fontSize="14" fill="#334155">
              开始时刻：{formatTime(selected.startHour, selected.startMin, is24h)}
            </text>
            <text x="200" y="120" fontSize="14" fill="#334155">
              结束时刻：{formatTime(selected.endHour, selected.endMin, is24h)}
            </text>
            <text x="460" y="98" fontSize="14" fill="#334155">
              经过时长：
            </text>
            <text x="460" y="120" fontSize="15" fontWeight="700" fill="#dc2626">
              {formatDuration(calcDuration(selected))}
            </text>
          </g>
        )}

        {!selected && (
          <text x="350" y="80" textAnchor="middle" fontSize="14" fill="#64748b">
            👆 点击上方彩色时段查看详细信息
          </text>
        )}
      </svg>

      {/* 底部睡眠统计 */}
      <div style={{
        marginTop: 16, padding: '14px 18px', borderRadius: 12,
        background: sleepHours >= 10 ? '#ecfdf5' : '#fef2f2',
        border: `2px solid ${sleepHours >= 10 ? '#10b981' : '#ef4444'}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Moon size={16} color="#6366f1" />
          <span style={{ fontWeight: 700, fontSize: 15, color: '#1e293b' }}>全天睡眠统计</span>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: '#334155' }}>
          睡觉时间：{formatTime(sleepActivity.startHour, sleepActivity.startMin, is24h)} → {formatTime(sleepActivity.endHour, sleepActivity.endMin, is24h)}，
          共 <strong style={{ color: '#6366f1' }}>{formatDuration(sleepMinutes)}</strong>（{sleepHours.toFixed(1)}小时）
        </p>
        <p style={{ margin: '6px 0 0', fontSize: 14, fontWeight: 600, color: sleepHours >= 10 ? '#059669' : '#dc2626' }}>
          {sleepHours >= 10
            ? '✅ 达标！小学生每天应睡够10小时，你做得很棒！'
            : `⚠️ 未达标！还差 ${formatDuration(600 - sleepMinutes)}，要早点睡觉哦～`}
        </p>
      </div>

      <div className={styles.labBadge} style={{ marginTop: 12, padding: '8px 14px', borderRadius: 8, background: '#fefce8', fontSize: 13, color: '#854d0e' }}>
        💡 小提示：24时计时法从0:00到24:00连续计时，不需要加"上午""下午"；经过时长 = 结束时刻 − 开始时刻。
      </div>
    </div>
  );
}