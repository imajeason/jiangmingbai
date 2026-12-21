'use client';
import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Shape = 'circle' | 'rect' | 'triangle';

export default function OneHalfLab() {
  const [mode, setMode] = useState<1 | 2>(1);
  const [shape, setShape] = useState<Shape>('circle');

  const shapeLabel: Record<Shape, string> = { circle: '月饼', rect: '蛋糕', triangle: '三角形' };

  const renderHalfShape = (cx: number, cy: number, even: boolean) => {
    const s = { stroke: '#334155', strokeWidth: 2.5 } as const;
    if (shape === 'circle') {
      return (
        <g>
          <circle cx={cx} cy={cy} r={60} fill="#FDE68A" {...s} />
          {even
            ? <line x1={cx} y1={cy - 60} x2={cx} y2={cy + 60} stroke="#2563eb" strokeWidth={2.2} strokeDasharray="5,3" />
            : <line x1={cx + 22} y1={cy - 56} x2={cx + 22} y2={cy + 56} stroke="#dc2626" strokeWidth={2.2} strokeDasharray="5,3" />}
          {even && <text x={cx - 30} y={cy + 6} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#92400e">一样大</text>}
          {even && <text x={cx + 30} y={cy + 6} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#92400e">一样大</text>}
          {!even && <>
            <text x={cx - 18} y={cy + 6} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#92400e">大份</text>
            <text x={cx + 41} y={cy + 6} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#dc2626">小份</text>
          </>}
        </g>
      );
    }
    if (shape === 'rect') {
      const w = 130, h = 85;
      return (
        <g>
          <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={6} fill="#FBCFE8" {...s} />
          {even
            ? <line x1={cx} y1={cy - h / 2} x2={cx} y2={cy + h / 2} stroke="#2563eb" strokeWidth={2.2} strokeDasharray="5,3" />
            : <line x1={cx + 28} y1={cy - h / 2} x2={cx + 28} y2={cy + h / 2} stroke="#dc2626" strokeWidth={2.2} strokeDasharray="5,3" />}
          {even && <>
            <text x={cx - 33} y={cy + 6} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#9d174d">一样大</text>
            <text x={cx + 33} y={cy + 6} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#9d174d">一样大</text>
          </>}
          {!even && <>
            <text x={cx - 18} y={cy + 6} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#9d174d">大份</text>
            <text x={cx + 46} y={cy + 6} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#dc2626">小份</text>
          </>}
        </g>
      );
    }
    // triangle (isosceles)
    const pts = even
      ? `${cx},${cy - 62} ${cx + 68},${cy + 50} ${cx - 68},${cy + 50}`
      : `${cx - 15},${cy - 62} ${cx + 75},${cy + 50} ${cx - 55},${cy + 50}`;
    return (
      <g>
        <polygon points={pts} fill="#BBF7D0" {...s} />
        {even && <>
          <line x1={cx} y1={cy - 62} x2={cx} y2={cy + 50} stroke="#94a3b8" strokeWidth={2} strokeDasharray="5,3" />
          <text x={cx - 28} y={cy + 20} textAnchor="middle" fontSize={14} fill="#166534">半</text>
          <text x={cx + 28} y={cy + 20} textAnchor="middle" fontSize={14} fill="#166534">半</text>
        </>}
        {!even && <>
          <line x1={cx - 15} y1={cy - 62} x2={cx + 10} y2={cy + 50} stroke="#94a3b8" strokeWidth={2} strokeDasharray="5,3" />
          <text x={cx - 22} y={cy + 20} textAnchor="middle" fontSize={13} fill="#166534">大份</text>
          <text x={cx + 42} y={cy + 20} textAnchor="middle" fontSize={11} fill="#166534">小</text>
        </>}
      </g>
    );
  };

  const renderFolds = () => {
    const labels = ['横对折', '竖对折', '对角线折'];
    const colors = ['#93c5fd', '#fdba74', '#d8b4fe'];
    return [0, 1, 2].map(i => {
      const cx = 160 + i * 200, cy = 185, sz = 110;
      return (
        <g key={i}>
          <rect x={cx - sz / 2} y={cy - sz / 2} width={sz} height={sz} rx={4} fill="#fff" stroke="#334155" strokeWidth={2.5} />
          {i === 0 && <>
            <rect x={cx - sz / 2} y={cy - sz / 2} width={sz} height={sz / 2} rx={4} fill={colors[0]} opacity={0.7} />
            <line x1={cx - sz / 2} y1={cy} x2={cx + sz / 2} y2={cy} stroke="#3b82f6" strokeWidth={2} strokeDasharray="5,3" />
          </>}
          {i === 1 && <>
            <rect x={cx - sz / 2} y={cy - sz / 2} width={sz / 2} height={sz} rx={4} fill={colors[1]} opacity={0.7} />
            <line x1={cx} y1={cy - sz / 2} x2={cx} y2={cy + sz / 2} stroke="#f97316" strokeWidth={2} strokeDasharray="5,3" />
          </>}
          {i === 2 && <>
            <polygon points={`${cx - sz / 2},${cy - sz / 2} ${cx + sz / 2},${cy - sz / 2} ${cx - sz / 2},${cy + sz / 2}`} fill={colors[2]} opacity={0.7} />
            <line x1={cx - sz / 2} y1={cy - sz / 2} x2={cx + sz / 2} y2={cy + sz / 2} stroke="#a855f7" strokeWidth={2} strokeDasharray="5,3" />
          </>}
          <text x={cx} y={cy + 80} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#475569">{labels[i]}</text>
          <rect x={cx - 28} y={cy + 90} width={56} height={24} rx={12} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.5} />
          <text x={cx} y={cy + 107} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#16a34a">= 1/2</text>
        </g>
      );
    });
  };

  const badges = [
    { label: '分子', desc: '取其中1份', color: '#dcfce7', border: '#16a34a', text: '#166534' },
    { label: '分数线', desc: '平均分', color: '#fef9c3', border: '#ca8a04', text: '#854d0e' },
    { label: '分母', desc: '共分成2份', color: '#dbeafe', border: '#2563eb', text: '#1e40af' },
  ];

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#f59e0b" />
        <span style={{ fontWeight: 700, fontSize: 17 }}>认识二分之一</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12 }}>
          {/* ---- Mode 1 ---- */}
          {mode === 1 && (<>
            <text x={360} y={32} textAnchor="middle" fontSize={19} fontWeight="bold" fill="#1e293b">
              是不是 1/2？{shapeLabel[shape]}平均分辨析
            </text>
            {/* Left: even split */}
            <text x={185} y={70} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#16a34a">✅ 平均分</text>
            {renderHalfShape(185, 180, true)}
            <rect x={125} y={265} width={120} height={32} rx={16} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
            <text x={185} y={287} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#166534">✅ 是 1/2</text>

            {/* Right: uneven split */}
            <text x={535} y={70} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#dc2626">❌ 没平均分</text>
            {renderHalfShape(535, 180, false)}
            <rect x={430} y={265} width={210} height={32} rx={16} fill="#fee2e2" stroke="#dc2626" strokeWidth={2} />
            <text x={535} y={287} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#991b1b">❌ 不是 1/2！没平均分</text>

            {/* Hint */}
            <rect x={160} y={325} width={400} height={38} rx={10} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.5} />
            <text x={360} y={350} textAnchor="middle" fontSize={14} fill="#1e40af">💡 关键：必须是「平均分」才能用分数表示哦！</text>
          </>)}

          {/* ---- Mode 2 ---- */}
          {mode === 2 && (<>
            <text x={360} y={32} textAnchor="middle" fontSize={19} fontWeight="bold" fill="#1e293b">正方形折法百变秀</text>
            <text x={360} y={58} textAnchor="middle" fontSize={14} fill="#64748b">三种折法，涂色面积相同，都是 1/2！</text>
            {renderFolds()}
            <rect x={120} y={320} width={480} height={44} rx={12} fill="#f0fdf4" stroke="#86efac" strokeWidth={2} />
            <text x={360} y={348} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#166534">✨ 折法不同，但每份面积一样大 = 都是 1/2！</text>
          </>)}

          {/* ---- Badge: 1/2 breakdown ---- */}
          <g transform="translate(0,375)">
            {badges.map((b, i) => {
              const bx = 95 + i * 200;
              return (
                <g key={i}>
                  <rect x={bx} y={0} width={160} height={38} rx={10} fill={b.color} stroke={b.border} strokeWidth={1.5} />
                  <text x={bx + 80} y={16} textAnchor="middle" fontSize={12} fontWeight="bold" fill={b.text}>{b.label}</text>
                  <text x={bx + 80} y={32} textAnchor="middle" fontSize={11} fill={b.text}>{b.desc}</text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* ---- Controls below SVG ---- */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0' }}>
          {([1, 2] as const).map(m => (
            <button
              key={m}
              className={mode === m ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => setMode(m)}
            >
              {m === 1 ? '平均分辨析' : '折法百变秀'}
            </button>
          ))}
          {mode === 1 && (['circle', 'rect', 'triangle'] as const).map(s => (
            <button
              key={s}
              className={shape === s ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => setShape(s)}
            >
              {shapeLabel[s]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}