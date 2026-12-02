'use client';

import React, { useState } from 'react';
import styles from '@/styles/animations.module.css';
import { Sparkles, RotateCcw, FastForward, Trophy, HelpCircle } from 'lucide-react';

type GamePhase = 'pick' | 'decision' | 'reveal';

export default function MontyHallLab() {
  const [doorCount, setDoorCount] = useState<3 | 10>(3);
  const [carDoor, setCarDoor] = useState<number>(() => Math.floor(Math.random() * 3));
  const [pickedDoor, setPickedDoor] = useState<number | null>(null);
  const [openedDoors, setOpenedDoors] = useState<number[]>([]);
  const [finalDoor, setFinalDoor] = useState<number | null>(null);
  const [phase, setPhase] = useState<GamePhase>('pick');
  const [lastAction, setLastAction] = useState<'stay' | 'switch' | null>(null);

  // 统计数据
  const [stayWins, setStayWins] = useState<number>(0);
  const [stayTotal, setStayTotal] = useState<number>(0);
  const [switchWins, setSwitchWins] = useState<number>(0);
  const [switchTotal, setSwitchTotal] = useState<number>(0);

  const startNewRound = (count: 3 | 10 = doorCount) => {
    setDoorCount(count);
    setCarDoor(Math.floor(Math.random() * count));
    setPickedDoor(null);
    setOpenedDoors([]);
    setFinalDoor(null);
    setPhase('pick');
    setLastAction(null);
  };

  const resetAll = (count: 3 | 10 = doorCount) => {
    startNewRound(count);
    setStayWins(0);
    setStayTotal(0);
    setSwitchWins(0);
    setSwitchTotal(0);
  };

  // 玩家初选一扇门，主持人立刻排除 N-2 扇山羊门，只留 1 扇未开门
  const handlePickDoor = (idx: number) => {
    if (phase !== 'pick') return;
    setPickedDoor(idx);

    const otherDoors = Array.from({ length: doorCount }, (_, i) => i).filter((i) => i !== idx);
    let keptDoor: number;
    if (idx === carDoor) {
      // 玩家碰巧初选就是跑车，主持人随机留下一扇山羊门
      keptDoor = otherDoors[Math.floor(Math.random() * otherDoors.length)];
    } else {
      // 跑车在另一边，主持人必须避开跑车门，所以留下的必然是 carDoor
      keptDoor = carDoor;
    }

    const toOpen = otherDoors.filter((i) => i !== keptDoor);
    setOpenedDoors(toOpen);
    setPhase('decision');
  };

  // 玩家决定坚持不换 or 果断换门
  const handleDecision = (action: 'stay' | 'switch') => {
    if (phase !== 'decision' || pickedDoor === null) return;
    const remainingDoor = Array.from({ length: doorCount }, (_, i) => i).find(
      (i) => i !== pickedDoor && !openedDoors.includes(i)
    )!;
    const chosen = action === 'stay' ? pickedDoor : remainingDoor;
    setFinalDoor(chosen);
    setLastAction(action);
    setPhase('reveal');

    const won = chosen === carDoor;
    if (action === 'stay') {
      setStayTotal((t) => t + 1);
      if (won) setStayWins((w) => w + 1);
    } else {
      setSwitchTotal((t) => t + 1);
      if (won) setSwitchWins((w) => w + 1);
    }
  };

  // 蒙特卡洛极速模拟 1000 局（同时测试不换与换门）
  const runBatchSim = (trials = 1000) => {
    let sWins = 0;
    let swWins = 0;
    for (let i = 0; i < trials; i++) {
      const car = Math.floor(Math.random() * doorCount);
      const pick = Math.floor(Math.random() * doorCount);
      if (pick === car) {
        sWins++;
      } else {
        swWins++;
      }
    }
    setStayTotal((t) => t + trials);
    setStayWins((w) => w + sWins);
    setSwitchTotal((t) => t + trials);
    setSwitchWins((w) => w + swWins);
  };

  const stayRate = stayTotal > 0 ? ((stayWins / stayTotal) * 100).toFixed(1) : '—';
  const switchRate = switchTotal > 0 ? ((switchWins / switchTotal) * 100).toFixed(1) : '—';
  const theoreticalStay = ((1 / doorCount) * 100).toFixed(1);
  const theoreticalSwitch = (((doorCount - 1) / doorCount) * 100).toFixed(1);

  const remainingClosedDoor =
    phase !== 'pick' && pickedDoor !== null
      ? Array.from({ length: doorCount }, (_, i) => i).find(
          (i) => i !== pickedDoor && !openedDoors.includes(i)
        )
      : null;

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar} style={{ flexWrap: 'wrap', gap: '10px' }}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>蒙提霍尔三门问题实验室（亲手挑战 + 蒙特卡洛验证）</span>
        </div>
        <div className={styles.labControls} style={{ flexWrap: 'wrap' }}>
          <button
            className={`${styles.controlBtn} ${doorCount === 3 ? styles.controlBtnActive : ''}`}
            onClick={() => resetAll(3)}
          >
            经典 3 门模式
          </button>
          <button
            className={`${styles.controlBtn} ${doorCount === 10 ? styles.controlBtnActive : ''}`}
            onClick={() => resetAll(10)}
          >
            10 门极限直觉模式
          </button>
          <button className={styles.controlBtn} onClick={() => runBatchSim(1000)}>
            <FastForward size={14} />
            <span>极速模拟 1000 次</span>
          </button>
          <button className={styles.controlBtn} onClick={() => resetAll(doorCount)}>
            <RotateCcw size={14} />
            <span>清零重来</span>
          </button>
        </div>
      </div>

      {/* 主交互舞台 */}
      <div className={styles.canvasWrapper} style={{ gap: '20px', padding: '24px 20px' }}>
        {/* 状态指引条 */}
        <div
          style={{
            width: '100%',
            maxWidth: '680px',
            padding: '12px 16px',
            borderRadius: '10px',
            background:
              phase === 'reveal'
                ? finalDoor === carDoor
                  ? '#ecfdf5'
                  : '#fef2f2'
                : '#eff6ff',
            border:
              phase === 'reveal'
                ? finalDoor === carDoor
                  ? '1px solid #6ee7b7'
                  : '1px solid #fca5a5'
                : '1px solid #bfdbfe',
            color:
              phase === 'reveal'
                ? finalDoor === carDoor
                  ? '#065f46'
                  : '#991b1b'
                : '#1e3a8a',
            fontSize: '0.9rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {phase === 'pick' && (
              <>
                <HelpCircle size={16} />
                第 1 步：请点击下方任意一扇门进行初选！（背后藏着 1 辆跑车 🚗 和 {doorCount - 1} 只山羊 🐐）
              </>
            )}
            {phase === 'decision' && (
              <>
                <HelpCircle size={16} />
                第 2 步：你选了 {pickedDoor! + 1} 号门！知情主持人帮你排除了 {openedDoors.length} 扇山羊门，只剩{' '}
                {remainingClosedDoor! + 1} 号门。现在决定：换不换？
              </>
            )}
            {phase === 'reveal' && (
              <>
                <Trophy size={16} />
                {finalDoor === carDoor
                  ? `恭喜赢走超级跑车！你刚才选择了【${lastAction === 'switch' ? '果断换门' : '坚持不换'}】。`
                  : `哎呀抽中了山羊！跑车其实藏在 ${carDoor + 1} 号门（你选择了【${lastAction === 'switch' ? '果断换门' : '坚持不换'}】）。`}
              </>
            )}
          </span>
          {phase === 'reveal' && (
            <button
              onClick={() => startNewRound(doorCount)}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                background: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              再来一局 →
            </button>
          )}
        </div>

        {/* 门阵列 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: doorCount === 3 ? 'repeat(3, minmax(110px, 150px))' : 'repeat(5, minmax(84px, 115px))',
            gap: doorCount === 3 ? '20px' : '12px',
            justifyContent: 'center',
            width: '100%',
            maxWidth: '680px',
          }}
        >
          {Array.from({ length: doorCount }).map((_, idx) => {
            const isOpenedByHost = openedDoors.includes(idx);
            const isRevealed = phase === 'reveal' || isOpenedByHost;
            const isPicked = pickedDoor === idx;
            const isFinal = finalDoor === idx;
            const isCar = carDoor === idx;
            const isSwitchTarget = phase === 'decision' && idx === remainingClosedDoor;

            return (
              <button
                key={idx}
                onClick={() => handlePickDoor(idx)}
                disabled={phase !== 'pick'}
                style={{
                  position: 'relative',
                  height: doorCount === 3 ? '160px' : '112px',
                  borderRadius: '12px',
                  border: isFinal
                    ? '3px solid #2563eb'
                    : isSwitchTarget
                    ? '2.5px dashed #10b981'
                    : isPicked
                    ? '2.5px solid #f59e0b'
                    : '2px solid #cbd5e1',
                  background: isRevealed
                    ? isCar
                      ? 'linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)'
                      : '#f1f5f9'
                    : 'linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%)',
                  color: isRevealed ? '#1e293b' : '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  cursor: phase === 'pick' ? 'pointer' : 'default',
                  boxShadow: isPicked || isSwitchTarget ? '0 8px 18px rgba(37,99,235,0.18)' : '0 2px 6px rgba(15,23,42,0.08)',
                  transition: 'transform 0.15s ease',
                }}
              >
                {/* 角标 */}
                <span
                  style={{
                    position: 'absolute',
                    top: '6px',
                    left: '8px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    opacity: 0.85,
                  }}
                >
                  #{idx + 1}
                </span>

                {isPicked && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '6px',
                      right: '6px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      background: '#f59e0b',
                      color: '#ffffff',
                      padding: '2px 6px',
                      borderRadius: '999px',
                    }}
                  >
                    初选
                  </span>
                )}

                {isSwitchTarget && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '6px',
                      right: '6px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      background: '#10b981',
                      color: '#ffffff',
                      padding: '2px 6px',
                      borderRadius: '999px',
                    }}
                  >
                    浓缩门
                  </span>
                )}

                {isRevealed ? (
                  <>
                    <span style={{ fontSize: doorCount === 3 ? '2.6rem' : '1.8rem', lineHeight: 1 }}>
                      {isCar ? '🚗' : '🐐'}
                    </span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                      {isCar ? '超级跑车' : isOpenedByHost ? '主持排雷' : '山羊'}
                    </span>
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: doorCount === 3 ? '2rem' : '1.4rem', lineHeight: 1 }}>🚪</span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                      {isPicked
                        ? `概率 1/${doorCount}`
                        : isSwitchTarget
                        ? `浓缩 ${doorCount - 1}/${doorCount}`
                        : '点击选择'}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* 决策按钮组 */}
        {phase === 'decision' && (
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={() => handleDecision('stay')}
              style={{
                padding: '10px 22px',
                borderRadius: '10px',
                border: '2px solid #f59e0b',
                background: '#fffbeb',
                color: '#b45309',
                fontWeight: 700,
                fontSize: '0.92rem',
                cursor: 'pointer',
              }}
            >
              坚持不换（守住 #{pickedDoor! + 1}，理论胜率 {theoreticalStay}%）
            </button>
            <button
              onClick={() => handleDecision('switch')}
              style={{
                padding: '10px 22px',
                borderRadius: '10px',
                border: '2px solid #059669',
                background: '#10b981',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.92rem',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(16,185,129,0.3)',
              }}
            >
              果断换门！（改选 #{remainingClosedDoor! + 1}，理论胜率 {theoreticalSwitch}%）
            </button>
          </div>
        )}

        {/* 胜率对比统计看板 */}
        <div
          style={{
            width: '100%',
            maxWidth: '680px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '14px',
            marginTop: '4px',
          }}
        >
          {/* 坚持不换统计 */}
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '12px',
              background: '#fffbeb',
              border: '1px solid #fde68a',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#92400e' }}>策略 A：坚持不换</span>
              <span style={{ fontSize: '0.78rem', color: '#b45309' }}>
                理论值: 1/{doorCount} ({theoreticalStay}%)
              </span>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#d97706', fontFamily: 'var(--font-mono)' }}>
              {stayRate}%{' '}
              <span style={{ fontSize: '0.78rem', fontWeight: 500, color: '#78350f' }}>
                ({stayWins} 胜 / {stayTotal} 局)
              </span>
            </div>
            <div style={{ height: '8px', background: '#fef3c7', borderRadius: '999px', marginTop: '8px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${stayTotal > 0 ? (stayWins / stayTotal) * 100 : 0}%`,
                  background: '#f59e0b',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>

          {/* 果断换门统计 */}
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '12px',
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#065f46' }}>策略 B：果断换门</span>
              <span style={{ fontSize: '0.78rem', color: '#047857' }}>
                理论值: {doorCount - 1}/{doorCount} ({theoreticalSwitch}%)
              </span>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669', fontFamily: 'var(--font-mono)' }}>
              {switchRate}%{' '}
              <span style={{ fontSize: '0.78rem', fontWeight: 500, color: '#064e3b' }}>
                ({switchWins} 胜 / {switchTotal} 局)
              </span>
            </div>
            <div style={{ height: '8px', background: '#d1fae5', borderRadius: '999px', marginTop: '8px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${switchTotal > 0 ? (switchWins / switchTotal) * 100 : 0}%`,
                  background: '#10b981',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 底部核心公式提示 */}
      <div className={styles.sliderPanel} style={{ justifyContent: 'center', fontSize: '0.84rem', color: '#475569' }}>
        <span>
          💡 <strong>破局关键：</strong>你初选就猜错的概率高达 <strong>{doorCount - 1}/{doorCount}</strong>；只要初选错了，知情主持人排掉其余山羊后，剩下的那扇“浓缩门”背后 <strong>100% 一定是跑车</strong>！
        </span>
      </div>
    </div>
  );
}
