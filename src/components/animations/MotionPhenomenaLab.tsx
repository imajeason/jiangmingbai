'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCw, Scissors } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'translate' | 'rotate' | 'symmetry';

export default function MotionPhenomenaLab() {
  const [mode, setMode] = useState<Mode>('translate');
  const [translateX, setTranslateX] = useState(0);
  const [rotateAngle, setRotateAngle] = useState(45);
  const [folded, setFolded] = useState(false);

  const modeInfo: Record<Mode, { label: string; color: string; icon: React.ReactNode }> = {
    translate: { label: '平移', color: '#2563eb', icon: <ArrowRight size={16} /> },
    rotate: { label: '旋转', color: '#d97706', icon: <RotateCw size={16} /> },
    symmetry: { label: '轴对称', color: '#7c3aed', icon: <Scissors size={16} /> },
  };

  const renderTranslate = () => (
    <g>
      {/* 轨道 */}
      <rect x="40" y="140" width="320" height="8" rx="4" fill="#cbd5e1" />
      <text x="200" y="170" textAnchor="middle" fontSize="13" fill="#64748b">轨道</text>
      {/* 滑块 */}
      <g transform={`translate(${translateX}, 0)`}>
        {/* 积木块 */}
        <rect x="80" y="90" width="60" height="50" rx="8" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
        <rect x="90" y="100" width="15" height="15" rx="3" fill="#93c5fd" />
        <rect x="115" y="100" width="15" height="15" rx="3" fill="#93c5fd" />
        <text x="110" y="132" textAnchor="middle" fontSize="11" fill="white">积木</text>
        {/* 方向箭头 */}
        <polygon points="150,115 170,115 170,108 185,118 170,128 170,121 150,121" fill="#ef4444" />
        <text x="168" y="100" textAnchor="middle" fontSize="11" fill="#ef4444">方向不变</text>
      </g>
      {/* 起始位置标记 */}
      <line x1="80" y1="155" x2="80" y2="165" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="80" y="178" textAnchor="middle" fontSize="11" fill="#94a3b8">起点</text>
      {/* 平移距离标注 */}
      {translateX > 0 && (
        <>
          <line x1="80" y1="85" x2={80 + translateX} y2="85" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,3" />
          <text x={80 + translateX / 2} y="78" textAnchor="middle" fontSize="12" fill="#ef4444">平移 {translateX}px</text>
        </>
      )}
    </g>
  );

  const renderRotate = () => {
    const cx = 200, cy = 130;
    const rad = (rotateAngle * Math.PI) / 180;
    // 弧线
    const arcR = 30;
    const startX = cx + arcR;
    const startY = cy;
    const endX = cx + arcR * Math.cos(-rad);
    const endY = cy + arcR * Math.sin(-rad);
    const largeArc = rotateAngle > 180 ? 1 : 0;

    return (
      <g>
        {/* 旋转中心 */}
        <circle cx={cx} cy={cy} r="6" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
        <text x={cx} y={cy + 20} textAnchor="middle" fontSize="11" fill="#92400e">旋转中心</text>
        {/* 风车叶片 */}
        <g transform={`rotate(${-rotateAngle}, ${cx}, ${cy})`}>
          <line x1={cx} y1={cy} x2={cx + 60} y2={cy} stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          <polygon points={`${cx + 55},${cy - 8} ${cx + 70},${cy} ${cx + 55},${cy + 8}`} fill="#ef4444" />
        </g>
        {/* 角度弧线 */}
        {rotateAngle > 0 && (
          <>
            <path
              d={`M ${startX} ${startY} A ${arcR} ${arcR} 0 ${largeArc} 0 ${endX} ${endY}`}
              fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="3,2"
            />
            <text x={cx + 40} y={cy - 25} textAnchor="middle" fontSize="13" fill="#d97706">{rotateAngle}°</text>
          </>
        )}
        {/* 参考线 */}
        <line x1={cx} y1={cy} x2={cx + 75} y2={cy} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,3" />
      </g>
    );
  };

  const renderSymmetry = () => {
    const axisX = 200;
    return (
      <g>
        {/* 对称轴虚线 */}
        <line x1={axisX} y1="50" x2={axisX} y2="210" stroke="#7c3aed" strokeWidth="2" strokeDasharray="6,4" />
        <text x={axisX} y="44" textAnchor="middle" fontSize="12" fill="#7c3aed">对称轴</text>
        {/* 左半蝴蝶（固定不动） */}
        <g>
          <ellipse cx={axisX - 40} cy="120" rx="35" ry="28" fill="#f472b6" opacity={folded ? 0.55 : 0.85} />
          <ellipse cx={axisX - 55} cy="95" rx="22" ry="18" fill="#fb923c" opacity={folded ? 0.55 : 0.75} />
          <ellipse cx={axisX - 50} cy="145" rx="18" ry="14" fill="#a78bfa" opacity={folded ? 0.55 : 0.75} />
        </g>
        {/* 右半蝴蝶（对折时翻转到左侧与左半完全重合） */}
        <g
          style={{ transition: 'transform 0.5s ease' }}
          transform={folded ? `translate(${axisX}, 0) scale(-1, 1) translate(${-axisX}, 0)` : ''}
        >
          <ellipse cx={axisX + 40} cy="120" rx="35" ry="28" fill="#f472b6" opacity="0.85" />
          <ellipse cx={axisX + 55} cy="95" rx="22" ry="18" fill="#fb923c" opacity="0.75" />
          <ellipse cx={axisX + 50} cy="145" rx="18" ry="14" fill="#a78bfa" opacity="0.75" />
        </g>
        {/* 蝴蝶身体 */}
        <ellipse cx={axisX} cy="120" rx="5" ry="30" fill="#1e293b" />
        {/* 重合标记 */}
        {folded && (
          <text x={axisX} y="185" textAnchor="middle" fontSize="13" fill="#16a34a" fontWeight="bold">✓ 完全重合！</text>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer} style={{ maxWidth: 520, margin: '0 auto', padding: 16 }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>生活中的运动现象实验室</span>
      </div>

      {/* 三种运动特点对比 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, fontSize: 12 }}>
        <div style={{ flex: 1, background: '#eff6ff', borderRadius: 8, padding: '6px 8px', border: '1px solid #bfdbfe' }}>
          <b style={{ color: '#2563eb' }}>平移</b><br />沿直线移动，方向不变
        </div>
        <div style={{ flex: 1, background: '#fffbeb', borderRadius: 8, padding: '6px 8px', border: '1px solid #fde68a' }}>
          <b style={{ color: '#d97706' }}>旋转</b><br />绕中心转动，位置变化
        </div>
        <div style={{ flex: 1, background: '#f5f3ff', borderRadius: 8, padding: '6px 8px', border: '1px solid #ddd6fe' }}>
          <b style={{ color: '#7c3aed' }}>轴对称</b><br />沿轴对折，完全重合
        </div>
      </div>

      {/* 模式切换 */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {(Object.keys(modeInfo) as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              flex: 1, padding: '8px 0', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
              background: mode === m ? modeInfo[m].color : '#f1f5f9',
              color: mode === m ? '#fff' : '#475569',
            }}
          >
            {modeInfo[m].icon} {modeInfo[m].label}
          </button>
        ))}
      </div>

      {/* SVG 画布 */}
      <svg viewBox="0 0 400 230" width="100%" style={{ maxHeight: 260, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {mode === 'translate' && renderTranslate()}
        {mode === 'rotate' && renderRotate()}
        {mode === 'symmetry' && renderSymmetry()}
      </svg>

      {/* 控制面板 */}
      <div style={{ marginTop: 12, padding: 12, background: '#f8fafc', borderRadius: 10 }}>
        {mode === 'translate' && (
          <div>
            <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>平移距离：{translateX}px</label>
            <input
              type="range" min={0} max={200} value={translateX}
              onChange={(e) => setTranslateX(Number(e.target.value))}
              style={{ width: '100%', marginTop: 6 }}
            />
          </div>
        )}
        {mode === 'rotate' && (
          <div>
            <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>旋转角度：{rotateAngle}°</label>
            <input
              type="range" min={0} max={360} value={rotateAngle}
              onChange={(e) => setRotateAngle(Number(e.target.value))}
              style={{ width: '100%', marginTop: 6 }}
            />
          </div>
        )}
        {mode === 'symmetry' && (
          <button
            onClick={() => setFolded(!folded)}
            style={{
              padding: '10px 24px', borderRadius: 8, border: 'none', cursor: 'pointer',
              background: folded ? '#7c3aed' : '#ede9fe', color: folded ? '#fff' : '#7c3aed',
              fontWeight: 600, fontSize: 14,
            }}
          >
            {folded ? '展开还原' : '🦋 对折验证'}
          </button>
        )}
      </div>

      {/* 底部结论 */}
      <div style={{ marginTop: 12, padding: 10, background: '#ecfdf5', borderRadius: 8, border: '1px solid #a7f3d0', fontSize: 13, color: '#065f46' }}>
        {mode === 'translate' && '💡 平移：物体沿直线移动，每个点移动的距离相同，方向不变，大小形状不变。'}
        {mode === 'rotate' && '💡 旋转：物体绕一个固定点（旋转中心）转动，各点到中心的距离不变。'}
        {mode === 'symmetry' && '💡 轴对称：沿对称轴对折后，两侧图形能够完全重合，对应点到轴的距离相等。'}
      </div>
    </div>
  );
}