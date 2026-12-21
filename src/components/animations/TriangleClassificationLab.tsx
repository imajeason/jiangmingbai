'use client';

import React, { useState } from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface TriangleData {
  name: string;
  angles: [number, number, number];
  sides: [string, string, string];
  type: string;
  color: string;
}

const triangles: Record<string, TriangleData> = {
  acute: { name: '锐角三角形', angles: [60, 70, 50], sides: ['不等边', '不等边', '不等边'], type: '三个角都是锐角', color: '#10b981' },
  right: { name: '直角三角形', angles: [90, 50, 40], sides: ['不等边', '不等边', '不等边'], type: '有一个角是直角(90°)', color: '#f59e0b' },
  obtuse: { name: '钝角三角形', angles: [120, 35, 25], sides: ['不等边', '不等边', '不等边'], type: '有一个角是钝角(>90°)', color: '#ef4444' },
  isosceles: { name: '等腰三角形', angles: [80, 50, 50], sides: ['相等', '相等', '不等边'], type: '有两条边相等，两个角相等', color: '#8b5cf6' },
  equilateral: { name: '等边三角形', angles: [60, 60, 60], sides: ['相等', '相等', '相等'], type: '三条边都相等，三个角都是60°', color: '#2563eb' },
  rightIsosceles: { name: '直角等腰三角形', angles: [90, 45, 45], sides: ['相等', '相等', '不等边'], type: '有一个直角，且两条直角边相等', color: '#ec4899' },
};

const challenges = [
  { visibleAngle: 30, angleLabel: '30°（锐角）', answer: '可能是锐角、直角或钝角三角形', reason: '只看到一个锐角，另外两个角可能是锐角+锐角（锐角△）、直角+锐角（直角△）或钝角+锐角（钝角△）。必须知道所有角才能确定！' },
  { visibleAngle: 90, angleLabel: '90°（直角）', answer: '一定是直角三角形', reason: '三角形内角和=180°，已知一个角是90°，另外两个角的和=90°，所以一定有一个直角，必然是直角三角形！' },
  { visibleAngle: 120, angleLabel: '120°（钝角）', answer: '一定是钝角三角形', reason: '三角形内角和=180°，已知一个角是120°(>90°)，已经有一个钝角了，所以必然是钝角三角形！' },
];

function drawTriangle(angles: [number, number, number], color: string, showRightAngle: boolean) {
  const cx = 200, cy = 160;
  let points: [number, number][];

  if (angles[0] === 90 && angles[1] === 45) {
    const s = 100;
    points = [[cx - s/2, cy + s/2], [cx + s/2, cy + s/2], [cx - s/2, cy - s/2]];
  } else if (angles[0] === 90) {
    const s = 110;
    points = [[cx - s/2, cy + s/3], [cx + s/2, cy + s/3], [cx - s/2, cy - s*0.7]];
  } else if (angles[0] === 60 && angles[1] === 60) {
    const s = 120;
    points = [[cx - s/2, cy + s*0.4], [cx + s/2, cy + s*0.4], [cx, cy - s*0.5]];
  } else if (angles[0] === 120) {
    points = [[cx - 70, cy + 40], [cx + 70, cy + 40], [cx - 30, cy - 50]];
  } else if (angles[0] === 80 && angles[1] === 50) {
    points = [[cx, cy - 60], [cx - 60, cy + 50], [cx + 60, cy + 50]];
  } else {
    points = [[cx, cy - 70], [cx - 80, cy + 50], [cx + 80, cy + 50]];
  }

  const pathData = `M${points[0][0]},${points[0][1]} L${points[1][0]},${points[1][1]} L${points[2][0]},${points[2][1]} Z`;

  return (
    <g>
      <path d={pathData} fill={color + '22'} stroke={color} strokeWidth="3" />
      {showRightAngle && angles[0] === 90 && (
        <rect x={points[0][0]} y={points[0][1] - 14} width="14" height="14" fill="none" stroke="#333" strokeWidth="2" />
      )}
      {/* Angle labels */}
      <text x={points[0][0] + (points[0][0] < cx ? -5 : 5)} y={points[0][1] - 12} textAnchor="middle" fontSize="13" fill="#1e3a8a" fontWeight="600">{angles[0]}°</text>
      <text x={points[1][0] + (points[1][0] < cx ? -5 : 5)} y={points[1][1] + 20} textAnchor="middle" fontSize="13" fill="#1e3a8a" fontWeight="600">{angles[1]}°</text>
      <text x={points[2][0] + (points[2][0] > cx ? 5 : -5)} y={points[2][1] + 20} textAnchor="middle" fontSize="13" fill="#1e3a8a" fontWeight="600">{angles[2]}°</text>
      {/* Equal marks on sides */}
      {angles[0] === 90 && angles[1] === 45 && (
        <>
          <line x1={(points[0][0]+points[1][0])/2 - 3} y1={(points[0][1]+points[1][1])/2 - 3} x2={(points[0][0]+points[1][0])/2 + 3} y2={(points[0][1]+points[1][1])/2 + 3} stroke="#333" strokeWidth="2"/>
          <line x1={(points[0][0]+points[2][0])/2 - 3} y1={(points[0][1]+points[2][1])/2 - 3} x2={(points[0][0]+points[2][0])/2 + 3} y2={(points[0][1]+points[2][1])/2 + 3} stroke="#333" strokeWidth="2"/>
        </>
      )}
      {angles[0] === 60 && angles[1] === 60 && (
        <>
          <line x1={(points[0][0]+points[1][0])/2 - 3} y1={(points[0][1]+points[1][1])/2 - 3} x2={(points[0][0]+points[1][0])/2 + 3} y2={(points[0][1]+points[1][1])/2 + 3} stroke="#333" strokeWidth="2"/>
          <line x1={(points[0][0]+points[2][0])/2 - 3} y1={(points[0][1]+points[2][1])/2 - 3} x2={(points[0][0]+points[2][0])/2 + 3} y2={(points[0][1]+points[2][1])/2 + 3} stroke="#333" strokeWidth="2"/>
          <line x1={(points[1][0]+points[2][0])/2 - 3} y1={(points[1][1]+points[2][1])/2 - 3} x2={(points[1][0]+points[2][0])/2 + 3} y2={(points[1][1]+points[2][1])/2 + 3} stroke="#333" strokeWidth="2"/>
        </>
      )}
    </g>
  );
}

export default function TriangleClassificationLab() {
  const [mode, setMode] = useState<'browse' | 'challenge'>('browse');
  const [selectedTriangle, setSelectedTriangle] = useState<string>('acute');
  const [selectedChallenge, setSelectedChallenge] = useState<number>(0);
  const [revealed, setRevealed] = useState<boolean>(false);

  const tri = triangles[selectedTriangle];
  const challenge = challenges[selectedChallenge];

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 520, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>三角形分类与猜角工坊</span>
      </div>

      {/* Mode Toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button onClick={() => { setMode('browse'); setRevealed(false); }} style={{ flex: 1, padding: '8px 0', borderRadius: 8, border: mode === 'browse' ? '2px solid #2563eb' : '2px solid #e5e7eb', background: mode === 'browse' ? '#eff6ff' : '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer', color: mode === 'browse' ? '#2563eb' : '#6b7280' }}>
          🔍 分类浏览器
        </button>
        <button onClick={() => { setMode('challenge'); setRevealed(false); }} style={{ flex: 1, padding: '8px 0', borderRadius: 8, border: mode === 'challenge' ? '2px solid #2563eb' : '2px solid #e5e7eb', background: mode === 'challenge' ? '#eff6ff' : '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer', color: mode === 'challenge' ? '#2563eb' : '#6b7280' }}>
          🎯 猜角挑战
        </button>
      </div>

      {mode === 'browse' && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            {Object.entries(triangles).map(([key, t]) => (
              <button key={key} onClick={() => setSelectedTriangle(key)} style={{ padding: '5px 10px', borderRadius: 6, border: selectedTriangle === key ? `2px solid ${t.color}` : '1px solid #d1d5db', background: selectedTriangle === key ? t.color + '18' : '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', color: selectedTriangle === key ? t.color : '#374151' }}>
                {t.name}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 400 280" width="100%" style={{ maxHeight: 260, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
            {drawTriangle(tri.angles, tri.color, true)}
            <text x="200" y="265" textAnchor="middle" fontSize="14" fill={tri.color} fontWeight="700">{tri.name}：{tri.type}</text>
          </svg>

          <div style={{ marginTop: 10, padding: '10px 14px', background: '#f0fdf4', borderRadius: 8, border: '1px solid #bbf7d0', fontSize: 13, color: '#166534' }}>
            <strong>📐 知识点：</strong>{tri.name}的{tri.type}。三角形内角和永远等于180°！
          </div>
        </>
      )}

      {mode === 'challenge' && (
        <>
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {challenges.map((_, i) => (
              <button key={i} onClick={() => { setSelectedChallenge(i); setRevealed(false); }} style={{ flex: 1, padding: '6px 0', borderRadius: 6, border: selectedChallenge === i ? '2px solid #f59e0b' : '1px solid #d1d5db', background: selectedChallenge === i ? '#fffbeb' : '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', color: selectedChallenge === i ? '#92400e' : '#374151' }}>
                题目{i + 1}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 400 260" width="100%" style={{ maxHeight: 240, background: '#fefce8', borderRadius: 12, border: '1px solid #fde68a' }}>
            {/* Draw triangle with only one visible angle */}
            <path d="M200,50 L100,200 L300,200 Z" fill="#fef9c320" stroke="#ca8a04" strokeWidth="3" />
            {/* Visible angle - top vertex */}
            <text x="200" y="38" textAnchor="middle" fontSize="16" fill="#b91c1c" fontWeight="700">
              {challenge.visibleAngle}°
            </text>
            {challenge.visibleAngle === 90 && (
              <rect x="192" y="50" width="14" height="14" fill="none" stroke="#b91c1c" strokeWidth="2.5" />
            )}
            {/* Hidden angles */}
            {!revealed && (
              <>
                <text x="85" y="220" textAnchor="middle" fontSize="14" fill="#6b7280">❓</text>
                <text x="315" y="220" textAnchor="middle" fontSize="14" fill="#6b7280">❓</text>
              </>
            )}
            {revealed && (
              <>
                <text x="85" y="220" textAnchor="middle" fontSize="13" fill="#1e3a8a">{challenge.visibleAngle === 30 ? '锐/直/钝?' : '锐角'}</text>
                <text x="315" y="220" textAnchor="middle" fontSize="13" fill="#1e3a8a">{challenge.visibleAngle === 30 ? '锐角' : '锐角'}</text>
              </>
            )}
            <text x="200" y="248" textAnchor="middle" fontSize="13" fill="#92400e" fontWeight="600">只露出一个角，猜猜这是什么三角形？</text>
          </svg>

          <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
            <button onClick={() => setRevealed(true)} style={{ flex: 1, padding: '8px 0', borderRadius: 8, border: 'none', background: revealed ? '#d1fae5' : '#fbbf24', fontSize: 14, fontWeight: 700, cursor: 'pointer', color: revealed ? '#065f46' : '#78350f' }}>
              {revealed ? '✅ 已揭晓' : '👁️ 点击揭晓答案'}
            </button>
          </div>

          {revealed && (
            <div style={{ marginTop: 10, padding: '12px 14px', background: '#eff6ff', borderRadius: 8, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', lineHeight: 1.7 }}>
              <strong>答案：</strong>{challenge.answer}<br />
              <strong>💡 原因：</strong>{challenge.reason}
            </div>
          )}

          {!revealed && (
            <div style={{ marginTop: 10, padding: '10px 14px', background: '#fef3c7', borderRadius: 8, border: '1px solid #fde68a', fontSize: 13, color: '#92400e' }}>
              <HelpCircle size={14} style={{ display: 'inline', marginRight: 4 }} />
              提示：三角形内角和=180°，想一想只露出一个角能确定三角形的类型吗？
            </div>
          )}
        </>
      )}
    </div>
  );
}