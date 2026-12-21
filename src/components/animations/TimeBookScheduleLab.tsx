'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const EVENTS = [
  {
    title: '系红领巾',
    time: '20 秒',
    icon: '🧣',
    analogy: '大约相当于安静地匀速数 20 下，远远不到 1 分钟！',
    unit: '很短的事 → 用「秒」做单位',
  },
  {
    title: '刷牙洗脸',
    time: '3 分钟',
    icon: '🪥',
    analogy: '大约相当于唱 3 遍儿歌的时间，正好把牙齿刷干净',
    unit: '几分钟到几十分钟 → 用「分」做单位',
  },
  {
    title: '一节数学课',
    time: '40 分钟',
    icon: '📐',
    analogy: '再加上 10 分钟课间和 10 分钟准备，正好凑满 1 小时！',
    unit: '几十分钟 → 用「分」做单位',
  },
  {
    title: '每天睡眠',
    time: '10 小时',
    icon: '😴',
    analogy: '从晚上 9:00 睡到次日早上 7:00，让大脑和身体充满电！',
    unit: '跨几个钟头的事 → 用「时」做单位',
  },
];

const SCHEDULE = [
  { time: '7:00', act: '起床洗漱', icon: '🌅', dur: '约 30 分钟', tip: '早睡早起精神好，自己叠被子、吃营养早餐！' },
  { time: '8:00', act: '校园上课', icon: '📚', dur: '上午约 4 小时', tip: '专心听讲 40 分钟，课间 10 分钟远眺护眼！' },
  { time: '12:00', act: '午饭午休', icon: '🍚', dur: '约 1 小时 30 分', tip: '细嚼慢咽不挑食，午休小睡下午更有精力！' },
  { time: '16:30', act: '户外运动', icon: '⚽', dur: '约 1 小时', tip: '跳绳跑步长高高，每天保证 1 小时户外活动！' },
  { time: '21:00', act: '按时睡觉', icon: '🌙', dur: '睡足 10 小时', tip: '睡前读 15 分钟绘本，不看电子屏入睡更香！' },
];

export default function TimeBookScheduleLab() {
  const [mode, setMode] = useState<0 | 1>(0);
  const [sel, setSel] = useState(0);

  const switchMode = (m: 0 | 1) => {
    setMode(m);
    setSel(0);
  };

  const activeEvent = EVENTS[Math.min(sel, EVENTS.length - 1)];
  const activeSched = SCHEDULE[Math.min(sel, SCHEDULE.length - 1)];

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#db2777" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#9d174d' }}>我的时间小书 · 时间量感与作息规划</span>
        <button className={styles.controlBtn} onClick={() => setSel(0)}>
          <RotateCcw size={14} /> 回到第1页
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {mode === 0 ? (
            <>
              <text x={360} y={32} textAnchor="middle" fontSize={17} fill="#1e293b" fontWeight={800}>
                ⏰ 时间单位体验馆 — 点击卡片感受“时、分、秒”量感
              </text>
              {EVENTS.map((e, i) => {
                const x = 24 + i * 172;
                const y = 50;
                const active = sel === i;
                return (
                  <g key={e.title} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
                    <rect
                      x={x}
                      y={y}
                      width={156}
                      height={106}
                      rx={14}
                      fill={active ? '#dbeafe' : '#ffffff'}
                      stroke={active ? '#2563eb' : '#cbd5e1'}
                      strokeWidth={active ? 2.4 : 1.5}
                    />
                    <text x={x + 78} y={y + 38} textAnchor="middle" fontSize={28}>
                      {e.icon}
                    </text>
                    <text x={x + 78} y={y + 66} textAnchor="middle" fontSize={14} fill="#1e293b" fontWeight={800}>
                      {e.title}
                    </text>
                    <text x={x + 78} y={y + 90} textAnchor="middle" fontSize={14} fill="#4f46e5" fontWeight={800}>
                      {e.time}
                    </text>
                  </g>
                );
              })}

              <rect x={36} y={176} width={648} height={224} rx={16} fill="#eff6ff" stroke="#93c5fd" strokeWidth={2} />
              <text x={360} y={214} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">
                {`${activeEvent.icon} ${activeEvent.title} — ${activeEvent.time}`}
              </text>
              <line x1={76} y1={232} x2={644} y2={232} stroke="#bfdbfe" strokeWidth={1.5} />
              <text x={360} y={268} textAnchor="middle" fontSize={15.5} fontWeight={700} fill="#334155">
                {`💡 量感类比：${activeEvent.analogy}`}
              </text>
              <text x={360} y={304} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#6d28d9">
                {`📏 单位选择：${activeEvent.unit}`}
              </text>
              <rect x={110} y={330} width={500} height={48} rx={10} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.5} />
              <text x={360} y={360} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#92400e">
                🔑 口诀：1 时 = 60 分，1 分 = 60 秒；瞬间动作选秒，几分钟选分，跨钟头选时！
              </text>
            </>
          ) : (
            <>
              <text x={360} y={32} textAnchor="middle" fontSize={17} fill="#1e293b" fontWeight={800}>
                📅 我的时间小书一日表 — 点击翻页查看作息规划
              </text>
              {SCHEDULE.map((s, i) => {
                const x = 18 + i * 138;
                const active = sel === i;
                return (
                  <g key={s.time} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
                    <rect
                      x={x}
                      y={50}
                      width={128}
                      height={92}
                      rx={12}
                      fill={active ? '#dcfce7' : '#ffffff'}
                      stroke={active ? '#16a34a' : '#cbd5e1'}
                      strokeWidth={active ? 2.4 : 1.5}
                    />
                    <text x={x + 64} y={80} textAnchor="middle" fontSize={23}>
                      {s.icon}
                    </text>
                    <text x={x + 64} y={104} textAnchor="middle" fontSize={13} fill="#15803d" fontWeight={800}>
                      {s.time}
                    </text>
                    <text x={x + 64} y={125} textAnchor="middle" fontSize={13} fill="#1e293b" fontWeight={700}>
                      {s.act}
                    </text>
                  </g>
                );
              })}

              <rect x={44} y={164} width={632} height={236} rx={16} fill="#f0fdf4" stroke="#86efac" strokeWidth={2} />
              <text x={360} y={202} textAnchor="middle" fontSize={21} fontWeight={900} fill="#166534">
                {`${activeSched.icon} ${activeSched.time} · ${activeSched.act}`}
              </text>
              <line x1={84} y1={220} x2={636} y2={220} stroke="#bbf7d0" strokeWidth={1.5} />
              <text x={360} y={258} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e293b">
                {`⏱️ 持续时长：${activeSched.dur}`}
              </text>
              <rect x={90} y={282} width={540} height={54} rx={10} fill="#fef9c3" stroke="#eab308" strokeWidth={1.5} />
              <text x={360} y={315} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#854d0e">
                {`🌟 健康作息贴士：${activeSched.tip}`}
              </text>
              <text x={360} y={374} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#15803d">
                {`第 ${sel + 1} / ${SCHEDULE.length} 页 — 睡眠足 10 小时 + 运动 1 小时，做时间的小主人！`}
              </text>
            </>
          )}
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          <button
            className={`${styles.controlBtn} ${mode === 0 ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode(0)}
          >
            ⏰ 模式1：时间单位体验馆
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 1 ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode(1)}
          >
            📅 模式2：我的一日时间小书
          </button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {mode === 0
            ? EVENTS.map((e, i) => (
                <button
                  key={e.title}
                  className={`${styles.controlBtn} ${sel === i ? styles.controlBtnActive : ''}`}
                  onClick={() => setSel(i)}
                >
                  {`${e.icon} ${e.title}`}
                </button>
              ))
            : SCHEDULE.map((s, i) => (
                <button
                  key={s.time}
                  className={`${styles.controlBtn} ${sel === i ? styles.controlBtnActive : ''}`}
                  onClick={() => setSel(i)}
                >
                  {`${s.icon} ${s.time} ${s.act}`}
                </button>
              ))}
        </div>
      </div>
    </div>
  );
}
