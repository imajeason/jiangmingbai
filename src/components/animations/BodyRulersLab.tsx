'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type RulerKey = 'zha' | 'foot' | 'step' | 'tuo';

interface BodyRuler {
  key: RulerKey;
  name: string;
  emoji: string;
  cm: number;
  desc: string;
  goodFor: string;
  color: string;
  bg: string;
}

const RULERS: BodyRuler[] = [
  { key: 'zha', name: '1 拃', emoji: '🖐️', cm: 14, desc: '大拇指尖到中指尖尽力张开的距离', goodFor: '量书本、文具盒、课桌等较短物体', color: '#2563eb', bg: '#eff6ff' },
  { key: 'foot', name: '1 脚长', emoji: '🦶', cm: 20, desc: '脚后跟到脚尖的长度', goodFor: '量地砖、床宽、小地毯等物体', color: '#d97706', bg: '#fffbeb' },
  { key: 'step', name: '1 步', emoji: '🚶', cm: 50, desc: '正常迈开一步，两脚尖之间的距离', goodFor: '量教室长、走廊、操场等较长距离', color: '#059669', bg: '#ecfdf5' },
  { key: 'tuo', name: '1 庹', emoji: '🙆', cm: 120, desc: '两臂水平向左右伸直，两中指尖的距离', goodFor: '量黑板长、门宽、大树一圈等较长物体', color: '#7c3aed', bg: '#faf5ff' },
];

interface ChallengeObj {
  id: number;
  name: string;
  emoji: string;
  lengthCm: number;
  bestRuler: RulerKey;
  hint: string;
}

const OBJECTS: ChallengeObj[] = [
  { id: 0, name: '数学书宽', emoji: '📘', lengthCm: 18, bestRuler: 'zha', hint: '比 1 拃多一点，用“拃”量最顺手！' },
  { id: 1, name: '课桌长', emoji: '🪑', lengthCm: 60, bestRuler: 'zha', hint: '约 4 拃多一点，用“拃”量最方便！' },
  { id: 2, name: '黑板长', emoji: '📋', lengthCm: 360, bestRuler: 'tuo', hint: '高挂在墙上，张开双臂用“庹”量约 3 庹最方便！' },
  { id: 3, name: '教室长', emoji: '🏫', lengthCm: 800, bestRuler: 'step', hint: '在地上走一走，用“步”量约 16 步最合适！' },
];

export default function BodyRulersLab() {
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn');
  const [activeKey, setActiveKey] = useState<RulerKey>('zha');
  const [objIdx, setObjIdx] = useState(0);
  const [chosenKey, setChosenKey] = useState<RulerKey | null>(null);

  const activeRuler = RULERS.find((r) => r.key === activeKey) || RULERS[0];
  const currentObj = OBJECTS[objIdx];
  const chosenRuler = chosenKey ? RULERS.find((r) => r.key === chosenKey) || null : null;
  const estUnits = chosenRuler ? Math.max(1, Math.round(currentObj.lengthCm / chosenRuler.cm)) : 0;
  const isBest = chosenKey === currentObj.bestRuler;

  const reset = () => {
    setActiveKey('zha');
    setObjIdx(0);
    setChosenKey(null);
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#d97706" />
          <span>身体尺实验室：1拃、1脚、1步、1庹</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#fef3c7', color: '#92400e', fontWeight: 700 }}>
            二年级上册 · 综合与实践
          </span>
        </div>
        <div className={styles.labControls}>
          <button className={mode === 'learn' ? styles.controlBtnActive : styles.controlBtn} onClick={() => setMode('learn')} style={{ fontSize: '0.8rem' }}>
            模式 A · 认识 4 把身体尺
          </button>
          <button className={mode === 'quiz' ? styles.controlBtnActive : styles.controlBtn} onClick={() => { setMode('quiz'); setChosenKey(null); }} style={{ fontSize: '0.8rem' }}>
            模式 B · 估测选尺挑战
          </button>
        </div>
      </div>

      <div className={styles.canvasWrapper} style={{ padding: 14 }}>
        <svg viewBox="0 0 720 380" width="100%" style={{ maxWidth: 720, background: '#f8fafc', borderRadius: 12, border: '1.5px solid #e2e8f0', display: 'block', margin: '0 auto' }}>
          {mode === 'learn' ? (
            <g>
              <text x={360} y={32} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e293b">
                {`${activeRuler.emoji} 认识「${activeRuler.name}」—— 二年级小朋友约 ${activeRuler.cm} 厘米`}
              </text>

              {/* Left visual box */}
              <rect x={30} y={54} width={310} height={220} rx={14} fill={activeRuler.bg} stroke={activeRuler.color} strokeWidth={2.5} />
              <text x={185} y={142} textAnchor="middle" fontSize={72}>{activeRuler.emoji}</text>

              {/* Measurement span line */}
              <line x1={70} y1={212} x2={300} y2={212} stroke={activeRuler.color} strokeWidth={4} strokeLinecap="round" />
              <line x1={70} y1={202} x2={70} y2={222} stroke={activeRuler.color} strokeWidth={3} />
              <line x1={300} y1={202} x2={300} y2={222} stroke={activeRuler.color} strokeWidth={3} />
              <rect x={125} y={224} width={120} height={30} rx={8} fill={activeRuler.color} />
              <text x={185} y={244} textAnchor="middle" fontSize={15} fontWeight={800} fill="#ffffff">
                {`约 ${activeRuler.cm} 厘米`}
              </text>

              {/* Right info panel */}
              <rect x={365} y={54} width={325} height={220} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={2} />
              <text x={527} y={90} textAnchor="middle" fontSize={17} fontWeight={900} fill={activeRuler.color}>
                怎么比划？
              </text>
              <text x={527} y={120} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
                {activeRuler.desc}
              </text>
              <line x1={390} y1={142} x2={665} y2={142} stroke="#e2e8f0" strokeWidth={1.5} />
              <text x={527} y={175} textAnchor="middle" fontSize={17} fontWeight={900} fill="#059669">
                最适合量什么？
              </text>
              <text x={527} y={205} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
                {activeRuler.goodFor}
              </text>
              <rect x={395} y={225} width={265} height={32} rx={8} fill="#fef3c7" />
              <text x={527} y={246} textAnchor="middle" fontSize={13} fontWeight={800} fill="#92400e">
                {activeRuler.cm >= 100 ? `120 厘米 = 1 米 20 厘米` : `比 1 米短，属于厘米级身体尺`}
              </text>

              {/* Bottom 4-ruler scale bar comparison */}
              <rect x={30} y={292} width={660} height={70} rx={12} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.5} />
              <text x={360} y={314} textAnchor="middle" fontSize={13} fontWeight={800} fill="#475569">
                4 把身体尺长度从小到大排排队：
              </text>
              <text x={360} y={346} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e40af">
                {'1 拃 (14cm)  <  1 脚长 (20cm)  <  1 步 (50cm)  <  1 庹 (120cm)'}
              </text>
            </g>
          ) : (
            <g>
              <text x={360} y={34} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e293b">
                {`估测挑战：量一量「${currentObj.emoji} ${currentObj.name}」（约 ${currentObj.lengthCm} 厘米）`}
              </text>
              <text x={360} y={58} textAnchor="middle" fontSize={13} fontWeight={700} fill="#64748b">
                在下方选择最顺手的身体尺，看看大约要量几下！
              </text>

              {/* Target object bar */}
              <rect x={70} y={82} width={580} height={74} rx={14} fill="#ffffff" stroke="#3b82f6" strokeWidth={2.5} />
              <text x={135} y={130} textAnchor="middle" fontSize={40}>{currentObj.emoji}</text>
              <text x={380} y={114} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">
                {`${currentObj.name}（实际约 ${currentObj.lengthCm >= 100 ? `${currentObj.lengthCm / 100} 米` : `${currentObj.lengthCm} 厘米`}）`}
              </text>
              <text x={380} y={140} textAnchor="middle" fontSize={13} fontWeight={700} fill="#64748b">
                {chosenRuler ? `你选择了「${chosenRuler.name}」（约 ${chosenRuler.cm}cm）去估测` : '请点击下方 4 把身体尺之一开始估测'}
              </text>

              {/* Measurement visualization */}
              {chosenRuler && (
                <g>
                  <rect x={70} y={174} width={580} height={82} rx={12} fill={isBest ? '#ecfdf5' : '#fffbeb'} stroke={isBest ? '#10b981' : '#f59e0b'} strokeWidth={2.5} />
                  <text x={360} y={206} textAnchor="middle" fontSize={18} fontWeight={900} fill={isBest ? '#065f46' : '#92400e'}>
                    {`大约需要 ${estUnits} 个「${chosenRuler.name}」（${estUnits} × ${chosenRuler.cm} ≈ ${estUnits * chosenRuler.cm} cm）`}
                  </text>
                  <text x={360} y={236} textAnchor="middle" fontSize={14} fontWeight={800} fill={isBest ? '#059669' : '#b45309'}>
                    {isBest ? `✅ 太棒了！选得最合适：${currentObj.hint}` : `💡 也能估出来，但试试别的尺子会不会更顺手？（${currentObj.hint}）`}
                  </text>
                </g>
              )}

              {/* Hint card */}
              <rect x={70} y={276} width={580} height={74} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.5} />
              <text x={360} y={306} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1d4ed8">
                🎯 选尺口诀：短物用手拃，墙上长物用双臂庹，地上长路用脚步量！
              </text>
              <text x={360} y={332} textAnchor="middle" fontSize={13} fontWeight={600} fill="#475569">
                每个人的身体尺长度略有不同，先用直尺量准自己的身体尺，估测才更准哦！
              </text>
            </g>
          )}
        </svg>

        {/* Controls below SVG */}
        {mode === 'learn' ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, justifyContent: 'center' }}>
            {RULERS.map((r) => (
              <button
                key={r.key}
                className={activeKey === r.key ? styles.controlBtnActive : styles.controlBtn}
                onClick={() => setActiveKey(r.key)}
              >
                {`${r.emoji} ${r.name} (约${r.cm}cm)`}
              </button>
            ))}
            <button className={styles.controlBtn} onClick={reset} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <RotateCcw size={15} /> 重置
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#475569' }}>切换被测物体：</span>
              {OBJECTS.map((o, idx) => (
                <button
                  key={o.id}
                  className={objIdx === idx ? styles.controlBtnActive : styles.controlBtn}
                  onClick={() => { setObjIdx(idx); setChosenKey(null); }}
                >
                  {`${o.emoji} ${o.name}`}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#475569' }}>选择身体尺：</span>
              {RULERS.map((r) => (
                <button
                  key={r.key}
                  className={chosenKey === r.key ? styles.controlBtnActive : styles.controlBtn}
                  onClick={() => setChosenKey(r.key)}
                >
                  {`${r.emoji} 用${r.name}量`}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '0 14px 12px', fontSize: 13, color: '#334155' }}>
        <CheckCircle2 size={16} color="#10b981" />
        <span>先记住自己的 1 拃、1 脚、1 步、1 庹，走到哪都能随时估测长度！</span>
      </div>
    </div>
  );
}
