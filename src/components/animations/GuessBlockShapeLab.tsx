'use client';

import React, { useState } from 'react';
import { Sparkles, Eye, RotateCcw, Lightbulb } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Challenge = 0 | 1 | 2;
type ViewMode = 'front' | 'side' | 'top' | 'reveal';

const challenges = [
  { front: '正方形', options: ['正方体', '长方体'], answer: '正方体', hint: '侧面和上面也都是正方形 → 正方体！长方体至少有一个面不是正方形。' },
  { front: '圆形', options: ['球', '竖放圆柱'], answer: '球', hint: '从侧面看也是圆形 → 球！竖放圆柱的侧面是长方形。' },
  { front: '长方形', options: ['长方体', '横放圆柱'], answer: '横放圆柱', hint: '从上面看是圆形 → 横放圆柱！长方体从上面看是长方形。' },
];

export default function GuessBlockShapeLab() {
  const [challenge, setChallenge] = useState<Challenge>(0);
  const [viewMode, setViewMode] = useState<ViewMode>('front');
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const c = challenges[challenge];

  const handleSelect = (opt: string) => {
    setSelected(opt);
    setShowResult(true);
  };

  const reset = () => {
    setSelected(null);
    setShowResult(false);
    setViewMode('front');
  };

  const switchChallenge = (idx: Challenge) => {
    setChallenge(idx);
    reset();
  };

  // SVG shadow views
  const renderShadow = () => {
    if (viewMode === 'reveal') return null;
    const baseStyle = { fill: '#374151', stroke: '#1f2937', strokeWidth: 2 };
    if (challenge === 0) {
      // front/side/top all show square for cube
      return <rect x="60" y="60" width="80" height="80" {...baseStyle} />;
    } else if (challenge === 1) {
      // ball: circle from all views
      return <circle cx="100" cy="100" r="45" {...baseStyle} />;
    } else {
      // horizontal cylinder: front=rectangle, side=circle, top=rectangle
      if (viewMode === 'side') {
        return <circle cx="100" cy="100" r="35" {...baseStyle} />;
      }
      return <rect x="40" y="75" width="120" height="50" rx="5" {...baseStyle} />;
    }
  };

  const viewLabel = viewMode === 'front' ? '正面视图' : viewMode === 'side' ? '侧面视图' : '上面视图';

  // 3D block illustration on reveal
  const renderBlock = () => {
    if (viewMode !== 'reveal') return null;
    if (challenge === 0) {
      // cube 3D
      return (
        <g>
          <polygon points="60,140 140,140 140,80 60,80" fill="#60a5fa" stroke="#2563eb" strokeWidth="2" />
          <polygon points="140,80 170,60 170,120 140,140" fill="#93c5fd" stroke="#2563eb" strokeWidth="2" />
          <polygon points="60,80 90,60 170,60 140,80" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" />
          <text x="100" y="115" textAnchor="middle" fontSize="14" fill="#1e3a8a" fontWeight="bold">正方体</text>
        </g>
      );
    } else if (challenge === 1) {
      // ball
      return (
        <g>
          <circle cx="105" cy="100" r="42" fill="#f97316" stroke="#c2410c" strokeWidth="2" />
          <ellipse cx="95" cy="88" rx="12" ry="8" fill="#fed7aa" opacity="0.6" />
          <text x="105" y="155" textAnchor="middle" fontSize="14" fill="#9a3412" fontWeight="bold">球</text>
        </g>
      );
    } else {
      // horizontal cylinder
      return (
        <g>
          <ellipse cx="60" cy="100" rx="15" ry="30" fill="#a78bfa" stroke="#6d28d9" strokeWidth="2" />
          <rect x="60" y="70" width="90" height="60" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" />
          <ellipse cx="150" cy="100" rx="15" ry="30" fill="#a78bfa" stroke="#6d28d9" strokeWidth="2" />
          <text x="105" y="155" textAnchor="middle" fontSize="14" fill="#5b21b6" fontWeight="bold">横放圆柱</text>
        </g>
      );
    }
  };

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 700, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>积木猜猜乐实验室</span>
      </div>

      {/* Challenge selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {challenges.map((_, i) => (
          <button
            key={i}
            onClick={() => switchChallenge(i as Challenge)}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: challenge === i ? '2px solid #2563eb' : '2px solid #d1d5db',
              background: challenge === i ? '#dbeafe' : '#f9fafb',
              color: challenge === i ? '#1e40af' : '#374151',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            挑战 {i + 1}
          </button>
        ))}
      </div>

      {/* Info bar */}
      <div style={{ background: '#fef9c3', borderRadius: 8, padding: '8px 12px', marginBottom: 12, fontSize: 14, color: '#854d0e' }}>
        <Lightbulb size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
        从正面看到的是「{c.front}」，请猜一猜它是什么积木？切换视角可获得更多线索！
      </div>

      {/* Main SVG area */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {/* Left: shadow view */}
        <div style={{ flex: 1, minWidth: 200, background: '#f3f4f6', borderRadius: 12, padding: 8, textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 4 }}>{viewMode === 'reveal' ? '已揭晓' : viewLabel}</div>
          <svg viewBox="0 0 200 200" width="100%" style={{ maxHeight: 200 }}>
            {viewMode === 'reveal' ? renderBlock() : renderShadow()}
            {viewMode !== 'reveal' && (
              <text x="100" y="185" textAnchor="middle" fontSize="12" fill="#6b7280">神秘阴影</text>
            )}
          </svg>
        </div>

        {/* Right: options & reasoning */}
        <div style={{ flex: 1, minWidth: 200, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {c.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={showResult}
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                border: selected === opt ? '2px solid #2563eb' : '2px solid #e5e7eb',
                background: showResult && opt === c.answer ? '#dcfce7' : selected === opt ? '#dbeafe' : '#fff',
                color: '#1f2937',
                fontWeight: 600,
                fontSize: 15,
                cursor: showResult ? 'default' : 'pointer',
              }}
            >
              {opt}
            </button>
          ))}

          {/* View buttons */}
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {(['front', 'side', 'top'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setViewMode(v)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 6,
                  border: viewMode === v ? '2px solid #2563eb' : '1px solid #d1d5db',
                  background: viewMode === v ? '#dbeafe' : '#fff',
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                <Eye size={12} style={{ verticalAlign: 'middle', marginRight: 2 }} />
                {v === 'front' ? '正面' : v === 'side' ? '侧面' : '上面'}
              </button>
            ))}
            <button
              onClick={() => setViewMode('reveal')}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: '2px solid #f59e0b',
                background: '#fef3c7',
                fontSize: 12,
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <RotateCcw size={12} style={{ verticalAlign: 'middle', marginRight: 2 }} />
              揭晓
            </button>
          </div>

          {/* Result */}
          {showResult && (
            <div style={{ marginTop: 8, padding: 10, borderRadius: 8, background: selected === c.answer ? '#dcfce7' : '#fee2e2', fontSize: 13 }}>
              <strong>{selected === c.answer ? '🎉 答对啦！' : '❌ 再想想！'}</strong>
              <p style={{ margin: '4px 0 0', color: '#374151' }}>{c.hint}</p>
            </div>
          )}

          <button
            onClick={reset}
            style={{ marginTop: 8, padding: '6px 12px', borderRadius: 6, border: '1px solid #d1d5db', background: '#f9fafb', fontSize: 12, cursor: 'pointer' }}
          >
            <RotateCcw size={12} style={{ verticalAlign: 'middle', marginRight: 2 }} />
            重置本题
          </button>
        </div>
      </div>

      {/* Bottom tip */}
      <div className={styles.labBadge} style={{ marginTop: 14, padding: '8px 12px', background: '#eff6ff', borderRadius: 8, fontSize: 13, color: '#1e40af' }}>
        💡 小技巧：多切换视角观察，结合排除法就能猜出正确答案！
      </div>
    </div>
  );
}