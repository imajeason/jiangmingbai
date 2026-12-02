'use client';

import React, { useState, useEffect } from 'react';
import styles from '@/styles/animations.module.css';
import { Sparkles, Play, Pause, RotateCcw, Scissors, Bug } from 'lucide-react';

type LabMode = 'ant' | 'cut-half' | 'cut-third';

export default function MobiusStripLab() {
  const [mode, setMode] = useState<LabMode>('ant');
  const [stripType, setStripType] = useState<'mobius' | 'cylinder'>('mobius');
  const [progress, setProgress] = useState<number>(0); // 0..100
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 1.5;
      });
    }, 35);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setProgress(0);
    setIsPlaying(false);
  };

  // 计算蚂蚁在 8 字形透视环上的位置
  // 对于普通环：一圈进度 0..100 都在蓝色外侧面 (surface = '外表面')
  // 对于莫比乌斯带：0..50 走过“表面 A”，50..100 穿过半扭转平滑进入“背面 B”，100 回到起点！
  const t = (progress / 100) * Math.PI * 2;
  // 莫比乌斯带用无穷大 ∞ 投影轨迹，普通纸环用标准椭圆轨迹
  const antX =
    stripType === 'mobius'
      ? 240 + 135 * Math.cos(t)
      : 240 + 130 * Math.cos(t);
  const antY =
    stripType === 'mobius'
      ? 145 + 62 * Math.sin(2 * t) * 0.72
      : 145 + 62 * Math.sin(t);

  const antOnBackside = stripType === 'mobius' && progress >= 50 && progress < 100;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar} style={{ flexWrap: 'wrap', gap: '10px' }}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#0d9488" />
          <span>莫比乌斯带拓扑实验室：单面爬行与神奇剪纸</span>
        </div>
        <div className={styles.labControls} style={{ flexWrap: 'wrap' }}>
          <button
            className={`${styles.controlBtn} ${mode === 'ant' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('ant')}
          >
            <Bug size={14} />
            <span>1. 蚂蚁爬行对比</span>
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 'cut-half' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('cut-half')}
          >
            <Scissors size={14} />
            <span>2. 沿 1/2 中线剪开</span>
          </button>
          <button
            className={`${styles.controlBtn} ${mode === 'cut-third' ? styles.controlBtnActive : ''}`}
            onClick={() => switchMode('cut-third')}
          >
            <Scissors size={14} />
            <span>3. 沿 1/3 处剪开</span>
          </button>
        </div>
      </div>

      {/* 主画布 */}
      <div className={styles.canvasWrapper} style={{ gap: '16px', padding: '20px' }}>
        {/* 蚂蚁模式切换普通环 vs 莫比乌斯带 */}
        {mode === 'ant' && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={() => {
                setStripType('mobius');
                setProgress(0);
                setIsPlaying(false);
              }}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                border: stripType === 'mobius' ? '2px solid #0d9488' : '1px solid #cbd5e1',
                background: stripType === 'mobius' ? '#f0fdfa' : '#ffffff',
                color: stripType === 'mobius' ? '#0f766e' : '#475569',
              }}
            >
              莫比乌斯带（拧半圈 180° · 1 个面 1 条边）
            </button>
            <button
              onClick={() => {
                setStripType('cylinder');
                setProgress(0);
                setIsPlaying(false);
              }}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                border: stripType === 'cylinder' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                background: stripType === 'cylinder' ? '#eff6ff' : '#ffffff',
                color: stripType === 'cylinder' ? '#1d4ed8' : '#475569',
              }}
            >
              普通纸环（扭转 0° · 2 个面 2 条边）
            </button>
          </div>
        )}

        {/* SVG 动画区域 */}
        <div
          style={{
            width: '100%',
            maxWidth: '640px',
            background: '#0f172a',
            borderRadius: '16px',
            padding: '14px',
            border: '1px solid #1e293b',
          }}
        >
          {mode === 'ant' && (
            <svg viewBox="0 0 480 280" width="100%" style={{ display: 'block' }}>
              {stripType === 'mobius' ? (
                <>
                  {/* 莫比乌斯 ∞ 丝带底图 */}
                  <path
                    d="M 105,145 C 105,70 190,70 240,145 C 290,220 375,220 375,145 C 375,70 290,70 240,145 C 190,220 105,220 105,145 Z"
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="30"
                    strokeOpacity="0.28"
                  />
                  {/* 中线轨道 */}
                  <path
                    d="M 105,145 C 105,70 190,70 240,145 C 290,220 375,220 375,145 C 375,70 290,70 240,145 C 190,220 105,220 105,145 Z"
                    fill="none"
                    stroke="#2dd4bf"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  {/* 半扭转交叉标记 */}
                  <circle cx="240" cy="145" r="18" fill="#0f172a" fillOpacity="0.7" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="240" y="118" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">
                    180° 半扭转融合处
                  </text>
                  <text x="240" y="34" textAnchor="middle" fill="#5eead4" fontSize="13" fontWeight="700">
                    莫比乌斯带：蚂蚁全程不翻边，走完 2L 路程爬遍正反“两面”！
                  </text>
                </>
              ) : (
                <>
                  {/* 普通椭圆双面纸环 */}
                  <ellipse
                    cx="240"
                    cy="145"
                    rx="130"
                    ry="62"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="30"
                    strokeOpacity="0.28"
                  />
                  <ellipse
                    cx="240"
                    cy="145"
                    rx="130"
                    ry="62"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <text x="240" y="34" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">
                    普通纸环：蚂蚁被锁死在外表面，永远触碰不到内侧表面！
                  </text>
                </>
              )}

              {/* 起点红旗 */}
              <circle cx={stripType === 'mobius' ? 375 : 370} cy="145" r="5" fill="#f43f5e" />
              <text x={stripType === 'mobius' ? 390 : 385} y="149" fill="#fda4af" fontSize="10" fontWeight="700">
                起点
              </text>

              {/* 蚂蚁圆点 */}
              <g transform={`translate(${antX}, ${antY})`}>
                <circle
                  r="11"
                  fill={antOnBackside ? '#f59e0b' : '#ec4899'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text y="4" textAnchor="middle" fontSize="11">
                  🐜
                </text>
              </g>

              {/* 底部状态栏 */}
              <text x="240" y="258" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">
                {stripType === 'mobius'
                  ? progress < 50
                    ? `前半程 (${progress.toFixed(0)}%)：正在爬行“正面”区域（粉色）`
                    : progress < 100
                    ? `后半程 (${progress.toFixed(0)}%)：穿过 180° 扭转！无需翻墙直接进入“反面”区域（金色）！`
                    : '完成闭环 (100%)：总路程 2L，证明纸带只有唯一 1 个面！'
                  : `爬行进度 (${progress.toFixed(0)}%)：始终停留在外表面，总路程仅 1L，内表面永远空白！`}
              </text>
            </svg>
          )}

          {mode === 'cut-half' && (
            <svg viewBox="0 0 480 280" width="100%" style={{ display: 'block' }}>
              <text x="240" y="30" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">
                实验二：沿正中线（1/2 处）剪一刀 —— 竟然不会断成两截！
              </text>

              {/* 剪开前（进度 < 50）与展开为大双面环（进度 >= 50）的平滑过渡 */}
              {progress < 55 ? (
                <g>
                  {/* 原莫比乌斯带 */}
                  <path
                    d="M 105,148 C 105,78 190,78 240,148 C 290,218 375,218 375,148 C 375,78 290,78 240,148 C 190,218 105,218 105,148 Z"
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="32"
                    strokeOpacity="0.32"
                  />
                  {/* 红色中线裁剪虚线 */}
                  <path
                    d="M 105,148 C 105,78 190,78 240,148 C 290,218 375,218 375,148 C 375,78 290,78 240,148 C 190,218 105,218 105,148 Z"
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                    strokeDashoffset={-progress * 6}
                  />
                  <text x="240" y="255" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="600">
                    ✂️ 剪刀正沿正中线剪切中（进度 {Math.min(100, Math.round((progress / 55) * 100))}%）...
                  </text>
                </g>
              ) : (
                <g>
                  {/* 展开成周长 2 倍的大双面环（带 2 整圈扭转） */}
                  <ellipse
                    cx="240"
                    cy="145"
                    rx="178"
                    ry="78"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="16"
                    strokeOpacity="0.8"
                  />
                  <ellipse
                    cx="240"
                    cy="145"
                    rx="178"
                    ry="78"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeDasharray="8 6"
                  />
                  <text x="240" y="138" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">
                    🎉 变成 1 个大一倍的双面大环！
                  </text>
                  <text x="240" y="162" textAnchor="middle" fill="#bae6fd" fontSize="11.5">
                    周长 × 2 ｜ 宽度 × 1/2 ｜ 2 个面、2 条边（扭转 720°）
                  </text>
                  <text x="240" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">
                    原 1 条旧边界 + 剪刀切出 1 条新边界 = 2 条边界 → 必然是一整条双面大环！
                  </text>
                </g>
              )}
            </svg>
          )}

          {mode === 'cut-third' && (
            <svg viewBox="0 0 480 280" width="100%" style={{ display: 'block' }}>
              <text x="240" y="30" textAnchor="middle" fill="#f9a8d4" fontSize="13" fontWeight="700">
                实验三：沿距边缘 1/3 处剪两圈 —— 变出魔术套连环！
              </text>

              {progress < 55 ? (
                <g>
                  <path
                    d="M 105,148 C 105,78 190,78 240,148 C 290,218 375,218 375,148 C 375,78 290,78 240,148 C 190,218 105,218 105,148 Z"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="36"
                    strokeOpacity="0.3"
                  />
                  {/* 两条偏移三分线裁剪轨迹 */}
                  <path
                    d="M 105,140 C 105,70 190,70 240,140 C 290,210 375,210 375,140 C 375,70 290,70 240,140 C 190,210 105,210 105,140 Z"
                    fill="none"
                    stroke="#fb7185"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    strokeDashoffset={-progress * 6}
                  />
                  <path
                    d="M 105,156 C 105,86 190,86 240,156 C 290,226 375,226 375,156 C 375,86 290,86 240,156 C 190,226 105,226 105,156 Z"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    strokeDashoffset={-progress * 6}
                  />
                  <text x="240" y="255" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="600">
                    ✂️ 剪刀沿 1/3 线绕纸环剪切足足 2 圈后回到切口（{Math.min(100, Math.round((progress / 55) * 100))}%）...
                  </text>
                </g>
              ) : (
                <g>
                  {/* 左侧小莫比乌斯环（保留的中间 1/3） */}
                  <circle
                    cx="175"
                    cy="145"
                    r="58"
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="12"
                    strokeOpacity="0.9"
                  />
                  <text x="175" y="142" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="800">
                    细小莫比乌斯环
                  </text>
                  <text x="175" y="158" textAnchor="middle" fill="#99f6e4" fontSize="10">
                    (原中间 1/3 · 周长 L)
                  </text>

                  {/* 右侧套在一起的大双面环（外侧 2/3 展开） */}
                  <ellipse
                    cx="295"
                    cy="145"
                    rx="105"
                    ry="72"
                    fill="none"
                    stroke="#f472b6"
                    strokeWidth="12"
                    strokeOpacity="0.88"
                  />
                  <text x="310" y="142" textAnchor="middle" fill="#fbcfe8" fontSize="11" fontWeight="800">
                    大双面环 (周长 2L)
                  </text>
                  <text x="310" y="158" textAnchor="middle" fill="#f9a8d4" fontSize="10">
                    紧紧相扣不可分离！
                  </text>

                  {/* 交叉穿套高亮 */}
                  <circle cx="222" cy="112" r="9" fill="#fbbf24" fillOpacity="0.3" stroke="#fbbf24" strokeWidth="1.5" />
                  <text x="240" y="255" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="600">
                    🎉 魔术结果：1 个细莫比乌斯带 + 1 个两倍周长大双面环，死死扣成拓扑连环！
                  </text>
                </g>
              )}
            </svg>
          )}
        </div>
      </div>

      {/* 底部播放与进度控制 */}
      <div className={styles.sliderPanel}>
        <div className={styles.labControls}>
          <button
            className={`${styles.controlBtn} ${isPlaying ? styles.controlBtnActive : ''}`}
            onClick={() => {
              if (progress >= 100) setProgress(0);
              setIsPlaying((p) => !p);
            }}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPlaying ? '暂停' : mode === 'ant' ? '开始蚂蚁爬行' : '开始动画剪开'}</span>
          </button>
          <button
            className={styles.controlBtn}
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
          >
            <RotateCcw size={14} />
            <span>复位</span>
          </button>
        </div>

        <div className={styles.sliderGroup}>
          <span className={styles.sliderLabel}>{mode === 'ant' ? '爬行进度' : '剪开进度'}</span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(progress)}
            onChange={(e) => {
              setIsPlaying(false);
              setProgress(Number(e.target.value));
            }}
            className={styles.sliderInput}
          />
          <span className={styles.sliderValue}>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
