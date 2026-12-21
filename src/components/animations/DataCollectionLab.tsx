'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, Dice5 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const FRUITS = [
  { name: '苹果', emoji: '🍎', color: '#ef4444' },
  { name: '香蕉', emoji: '🍌', color: '#eab308' },
  { name: '草莓', emoji: '🍓', color: '#ec4899' },
  { name: '西瓜', emoji: '🍉', color: '#22c55e' },
];

// 正字笔画数据：每笔的 x1,y1 -> x2,y2（相对单元格左上角偏移）
const STROKES = [
  [[1, 3], [17, 3]],       // 1. 顶部横
  [[9, 3], [9, 20]],       // 2. 中间竖
  [[9, 11], [16, 11]],     // 3. 右侧短横
  [[3, 10], [3, 20]],      // 4. 左侧短竖
  [[0, 20], [18, 20]],     // 5. 底部长横
];

function renderTally(count: number, ox: number, oy: number, color: string) {
  const groups = Math.floor(count / 5);
  const rem = count % 5;
  const paths: React.ReactElement[] = [];
  for (let g = 0; g < groups; g++) {
    const gx = ox + g * 32;
    STROKES.forEach((s, i) => {
      paths.push(
        <line key={`g${g}s${i}`} x1={gx + s[0][0]} y1={oy + s[0][1]}
          x2={gx + s[1][0]} y2={oy + s[1][1]}
          stroke={color} strokeWidth="3" strokeLinecap="round" />
      );
    });
  }
  const rx = ox + groups * 32;
  for (let i = 0; i < rem; i++) {
    const s = STROKES[i];
    paths.push(
      <line key={`r${i}`} x1={rx + s[0][0]} y1={oy + s[0][1]}
        x2={rx + s[1][0]} y2={oy + s[1][1]}
        stroke={color} strokeWidth="3" strokeLinecap="round" />
    );
  }
  return paths;
}

export default function DataCollectionLab() {
  const [votes, setVotes] = useState<number[]>([7, 4, 9, 5]);

  const total = votes.reduce((a, b) => a + b, 0);
  const maxV = Math.max(...votes);
  const minV = Math.min(...votes);
  const diff = maxV - minV;
  const favIdx = votes.indexOf(maxV);

  const vote = (i: number) => setVotes(p => p.map((v, j) => j === i ? v + 1 : v));
  const reset = () => setVotes([0, 0, 0, 0]);
  const simulate = () => {
    const nv = [...votes];
    for (let k = 0; k < 10; k++) nv[Math.floor(Math.random() * 4)]++;
    setVotes(nv);
  };

  const barMaxW = 260;
  const scale = maxV > 0 ? barMaxW / maxV : 0;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 640, margin: '0 auto' }}>
      {/* 工具栏 */}
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>🗳️ 班级最爱水果投票统计站</span>
      </div>

      {/* 操作按钮 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {FRUITS.map((f, i) => (
          <button key={f.name} onClick={() => vote(i)}
            style={{
              padding: '8px 16px', borderRadius: 12, border: `2px solid ${f.color}`,
              background: '#fff', cursor: 'pointer', fontSize: 15, fontWeight: 600, color: f.color,
            }}>
            {f.emoji} {f.name} +1票
          </button>
        ))}
        <button onClick={simulate}
          style={{ padding: '8px 14px', borderRadius: 12, border: '2px solid #6366f1', background: '#eef2ff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
          <Dice5 size={16} /> 模拟10票
        </button>
        <button onClick={reset}
          style={{ padding: '8px 14px', borderRadius: 12, border: '2px solid #94a3b8', background: '#f8fafc', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
          <RotateCcw size={16} /> 重置
        </button>
      </div>

      {/* SVG 可视化 */}
      <svg viewBox="0 0 520 380" width="100%" style={{ maxHeight: 420, background: '#f0f9ff', borderRadius: 16, border: '2px solid #bae6fd' }}>
        {/* 标题 */}
        <text x={260} y={28} textAnchor="middle" fontSize={16} fontWeight={700} fill="#1e3a8a">投票结果统计</text>

        {/* 正字记录表 */}
        <text x={16} y={58} fontSize={13} fontWeight={600} fill="#334155">📝 正字记录：</text>
        {FRUITS.map((f, i) => (
          <g key={`tally-${i}`}>
            <text x={16} y={82 + i * 30} fontSize={13} fill="#475569">{f.emoji}{f.name}</text>
            {votes[i] > 0 ? renderTally(votes[i], 100, 66 + i * 30, f.color) : (
              <text x={100} y={82 + i * 30} fontSize={12} fill="#94a3b8">暂无</text>
            )}
          </g>
        ))}

        {/* 分隔线 */}
        <line x1={16} y1={205} x2={504} y2={205} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="4 3" />

        {/* 条形统计图 */}
        <text x={16} y={228} fontSize={13} fontWeight={600} fill="#334155">📊 条形统计图：</text>
        {FRUITS.map((f, i) => {
          const by = 240 + i * 32;
          const bw = votes[i] * scale;
          return (
            <g key={`bar-${i}`}>
              <text x={16} y={by + 14} fontSize={13} fill="#475569">{f.emoji}{f.name}</text>
              <rect x={80} y={by} width={Math.max(bw, votes[i] > 0 ? 4 : 0)} height={22} rx={4} fill={f.color} opacity={0.85} />
              <text x={86 + bw} y={by + 15} fontSize={13} fontWeight={700} fill="#1e293b">{votes[i]}票</text>
            </g>
          );
        })}

        {/* 底部统计 */}
        <rect x={16} y={358} width={488} height={1} fill="#e2e8f0" />
      </svg>

      {/* 结论卡片 */}
      {total > 0 && (
        <div style={{ marginTop: 12, padding: '12px 16px', background: '#fefce8', borderRadius: 12, border: '2px solid #fde047', fontSize: 14, lineHeight: 1.8 }}>
          <span className={styles.labBadge} style={{ background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: 8, marginRight: 6 }}>统计结果</span>
          <div>📦 总票数：<b>{total}</b> 票</div>
          {maxV > 0 && (
            <>
              <div>🏆 最受欢迎：<b style={{ color: FRUITS[favIdx].color }}>{FRUITS[favIdx].emoji} {FRUITS[favIdx].name}</b>（{maxV}票）</div>
              <div>📐 最多与最少相差：<b>{diff}</b> 票</div>
            </>
          )}
          <div style={{ marginTop: 4, fontSize: 12, color: '#78716c' }}>💡 小提示：「正」字每一笔代表1票，一个完整的「正」字代表5票哦！</div>
        </div>
      )}
    </div>
  );
}