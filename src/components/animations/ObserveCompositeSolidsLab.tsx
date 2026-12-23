'use client';

import React, { useState } from 'react';

type SceneKey = 'box-cyl' | 'two-cubes' | 'sphere-cube';

const SCENES: Record<SceneKey, { title: string; tip: string; frontDesc: string; leftDesc: string; topDesc: string }> = {
  'box-cyl': {
    title: '长方体 + 圆柱',
    tip: '前面看圆柱是长方形，上面看圆柱才是圆！',
    frontDesc: '左边长方体（宽矮）+ 右边圆柱（窄高，投影成矩形）',
    leftDesc: '矮长方体挡在前面吗？不，右边高圆柱会从上方露出来！',
    topDesc: '左侧是一个长方形底面，右侧是一个圆形底面',
  },
  'two-cubes': {
    title: '大长方体 + 小正方体',
    tip: '小正方体如果藏在后面且更矮，正面就完全看不见它。',
    frontDesc: '正面被大长方体挡住，只能看到一个大长方形',
    leftDesc: '从左面看，大长方体在右，小正方体在左（露出侧面）',
    topDesc: '从上面看，一大一小两个矩形贴在一起，绝不会漏掉！',
  },
  'sphere-cube': {
    title: '正方体 + 球',
    tip: '球无论从哪个方向垂直看，投影永远是圆！',
    frontDesc: '左方正方体（正方形），右方球（圆形）',
    leftDesc: '如果球紧贴正方体右侧，左面看是正方形，球被遮挡在后',
    topDesc: '从上面看，左边正方形、右边圆形并排',
  },
};

export default function ObserveCompositeSolidsLab() {
  const [scene, setScene] = useState<SceneKey>('box-cyl');
  const [view, setView] = useState<'front' | 'left' | 'top'>('front');
  const info = SCENES[scene];

  const renderViewSvg = () => {
    if (scene === 'box-cyl') {
      if (view === 'front') {
        return (
          <g>
            <rect x={60} y={88} width={96} height={52} rx={3} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
            <rect x={176} y={48} width={44} height={92} rx={3} fill="#fbbf24" stroke="#92400e" strokeWidth={2} />
            <text x={108} y={118} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>长方体</text>
            <text x={198} y={98} textAnchor="middle" fontSize={12} fill="#78350f" fontWeight={700}>圆柱</text>
          </g>
        );
      }
      if (view === 'left') {
        return (
          <g>
            <rect x={112} y={48} width={52} height={92} rx={3} fill="#fbbf24" stroke="#92400e" strokeWidth={2} />
            <rect x={104} y={88} width={68} height={52} rx={3} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} opacity={0.92} />
            <text x={138} y={72} textAnchor="middle" fontSize={11} fill="#78350f" fontWeight={700}>露出上部</text>
            <text x={138} y={118} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>长方体</text>
          </g>
        );
      }
      return (
        <g>
          <rect x={60} y={64} width={96} height={62} rx={3} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2} />
          <circle cx={198} cy={95} r={24} fill="#fde68a" stroke="#92400e" strokeWidth={2} />
          <text x={108} y={99} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>长方形</text>
          <text x={198} y={99} textAnchor="middle" fontSize={12} fill="#78350f" fontWeight={700}>圆</text>
        </g>
      );
    }

    if (scene === 'two-cubes') {
      if (view === 'front') {
        return (
          <g>
            <rect x={85} y={56} width={110} height={84} rx={3} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
            <rect x={118} y={98} width={44} height={42} fill="none" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 4" />
            <text x={140} y={82} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>大长方体</text>
            <text x={140} y={123} textAnchor="middle" fontSize={11} fill="#991b1b" fontWeight={700}>(后面被挡)</text>
          </g>
        );
      }
      if (view === 'left') {
        return (
          <g>
            <rect x={76} y={98} width={48} height={42} rx={3} fill="#34d399" stroke="#065f46" strokeWidth={2} />
            <rect x={124} y={56} width={72} height={84} rx={3} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
            <text x={100} y={123} textAnchor="middle" fontSize={11} fill="#064e3b" fontWeight={700}>小方块</text>
            <text x={160} y={102} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>大长方体</text>
          </g>
        );
      }
      return (
        <g>
          <rect x={85} y={84} width={110} height={60} rx={3} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2} />
          <rect x={118} y={42} width={44} height={42} rx={3} fill="#a7f3d0" stroke="#065f46" strokeWidth={2} />
          <text x={140} y={118} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>前：大长方体</text>
          <text x={140} y={67} textAnchor="middle" fontSize={11} fill="#064e3b" fontWeight={700}>后：小</text>
        </g>
      );
    }

    // sphere-cube
    if (view === 'front') {
      return (
        <g>
          <rect x={72} y={70} width={70} height={70} rx={3} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
          <circle cx={182} cy={105} r={32} fill="#f472b6" stroke="#9d174d" strokeWidth={2} />
          <text x={107} y={110} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>正方体</text>
          <text x={182} y={110} textAnchor="middle" fontSize={12} fill="#831843" fontWeight={700}>球→圆</text>
        </g>
      );
    }
    if (view === 'left') {
      return (
        <g>
          <circle cx={140} cy={105} r={32} fill="none" stroke="#db2777" strokeWidth={2} strokeDasharray="5 4" />
          <rect x={105} y={70} width={70} height={70} rx={3} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} opacity={0.9} />
          <text x={140} y={100} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>正方体</text>
          <text x={140} y={119} textAnchor="middle" fontSize={11} fill="#831843" fontWeight={700}>(球被挡在后)</text>
        </g>
      );
    }
    return (
      <g>
        <rect x={72} y={60} width={70} height={70} rx={3} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2} />
        <circle cx={182} cy={95} r={32} fill="#fbcfe8" stroke="#9d174d" strokeWidth={2} />
        <text x={107} y={99} textAnchor="middle" fontSize={12} fill="#0f172a" fontWeight={700}>正方形</text>
        <text x={182} y={99} textAnchor="middle" fontSize={12} fill="#831843" fontWeight={700}>圆</text>
      </g>
    );
  };

  const viewDesc = view === 'front' ? info.frontDesc : view === 'left' ? info.leftDesc : info.topDesc;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(Object.keys(SCENES) as SceneKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setScene(k)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: scene === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: scene === k ? '#2563eb' : '#f8fafc',
                color: scene === k ? '#ffffff' : '#0f172a',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {SCENES[k].title}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {([
            ['front', '前面看'],
            ['left', '左面看'],
            ['top', '上面看'],
          ] as const).map(([v, label]) => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                border: '1px solid #cbd5e1',
                background: view === v ? '#0f172a' : '#f1f5f9',
                color: view === v ? '#ffffff' : '#334155',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        <svg viewBox="0 0 280 165" style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block', margin: '0 auto' }}>
          <line x1={30} y1={140} x2={250} y2={140} stroke="#cbd5e1" strokeWidth={2} />
          <text x={140} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">
            {view === 'front' ? '正投影：从前面垂直看' : view === 'left' ? '正投影：从左面垂直看' : '正投影：从上面垂直看'}
          </text>
          {renderViewSvg()}
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <div><strong>当前看到：</strong>{viewDesc}</div>
        <div style={{ marginTop: 4, color: '#0369a1' }}><strong>口诀提示：</strong>{info.tip}</div>
      </div>
    </div>
  );
}
