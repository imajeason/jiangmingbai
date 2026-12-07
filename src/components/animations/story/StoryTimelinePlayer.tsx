'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  MessageSquare,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import {
  playStorySound,
  speakNarration,
  stopNarration,
  StorySoundType,
} from './soundEffects';

export interface StoryAct {
  id: string;
  title: string;
  start: number;
  end: number;
  badgeColor?: string;
}

export interface StorySubtitleCue {
  start: number;
  end: number;
  speaker: string;
  speakerColor?: string;
  text: string;
}

export interface StorySoundCue {
  time: number;
  sound: StorySoundType;
}

interface StoryTimelinePlayerProps {
  title: string;
  duration: number;
  acts: StoryAct[];
  subtitles: StorySubtitleCue[];
  soundCues?: StorySoundCue[];
  /** 当时间到达该节点时自动暂停（用于弹出片尾互动测验），用户可继续或重播 */
  autoPauseAt?: number;
  renderStage: (ctx: {
    time: number;
    isPlaying: boolean;
    soundEnabled: boolean;
    jumpTo: (sec: number) => void;
    pause: () => void;
    play: () => void;
  }) => React.ReactNode;
  footerExtra?: React.ReactNode;
}

export default function StoryTimelinePlayer({
  title,
  duration,
  acts,
  subtitles,
  soundCues = [],
  autoPauseAt,
  renderStage,
  footerExtra,
}: StoryTimelinePlayerProps) {
  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.25>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);

  const lastTickRef = useRef<number | null>(null);
  const prevTimeRef = useRef<number>(0);
  const lastSpokenTextRef = useRef<string>('');
  const autoPausedTriggeredRef = useRef<boolean>(false);

  // 当前幕与当前字幕
  const currentAct =
    acts.find((a) => time >= a.start && time < a.end) || acts[acts.length - 1];
  const currentSub = subtitles.find((s) => time >= s.start && time < s.end);

  // 60fps 动画循环
  useEffect(() => {
    if (!isPlaying) {
      lastTickRef.current = null;
      return;
    }

    let rafId: number;
    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const dt = ((now - lastTickRef.current) / 1000) * speed;
      lastTickRef.current = now;

      setTime((prev) => {
        const next = Math.min(duration, prev + dt);
        if (
          autoPauseAt !== undefined &&
          !autoPausedTriggeredRef.current &&
          prev < autoPauseAt &&
          next >= autoPauseAt
        ) {
          autoPausedTriggeredRef.current = true;
          setIsPlaying(false);
          return autoPauseAt;
        }
        if (next >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, duration, autoPauseAt]);

  // 拟音音效触发器
  useEffect(() => {
    if (isPlaying && soundEnabled) {
      const prev = prevTimeRef.current;
      if (time > prev) {
        soundCues.forEach((cue) => {
          if (cue.time > prev && cue.time <= time) {
            playStorySound(cue.sound, true);
          }
        });
      }
    }
    prevTimeRef.current = time;
  }, [time, isPlaying, soundEnabled, soundCues]);

  // 可选语音旁白朗读同步
  useEffect(() => {
    if (!isPlaying || !voiceEnabled) {
      if (!isPlaying) stopNarration();
      return;
    }
    if (currentSub && currentSub.text !== lastSpokenTextRef.current) {
      lastSpokenTextRef.current = currentSub.text;
      speakNarration(currentSub.text, true);
    }
  }, [currentSub, isPlaying, voiceEnabled]);

  useEffect(() => {
    return () => stopNarration();
  }, []);

  const handlePlayToggle = () => {
    if (!isPlaying) {
      if (time >= duration - 0.05) {
        setTime(0);
        prevTimeRef.current = 0;
        autoPausedTriggeredRef.current = false;
        lastSpokenTextRef.current = '';
      }
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const jumpTo = (sec: number) => {
    const clamped = Math.max(0, Math.min(duration, sec));
    prevTimeRef.current = clamped;
    if (autoPauseAt !== undefined && clamped < autoPauseAt) {
      autoPausedTriggeredRef.current = false;
    }
    lastSpokenTextRef.current = '';
    setTime(clamped);
  };

  const handleReplay = () => {
    prevTimeRef.current = 0;
    autoPausedTriggeredRef.current = false;
    lastSpokenTextRef.current = '';
    setTime(0);
    setIsPlaying(true);
  };

  const formatSec = (s: number) => {
    const whole = Math.floor(s);
    const mm = String(Math.floor(whole / 60)).padStart(1, '0');
    const ss = String(whole % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto',
        borderRadius: '18px',
        background: '#fffdf7',
        border: '2px solid #fde68a',
        boxShadow: '0 10px 28px rgba(217, 119, 6, 0.1)',
        overflow: 'hidden',
      }}
    >
      {/* 绘本小剧场顶部标题 + 分幕导航胶囊 */}
      <div
        style={{
          padding: '12px 16px',
          background: 'linear-gradient(90deg, #fffbeb 0%, #fef3c7 100%)',
          borderBottom: '1px solid #fde68a',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={17} color="#d97706" />
          <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#78350f' }}>{title}</span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '999px',
              background: '#ffffff',
              color: '#b45309',
              border: '1px solid #fcd34d',
            }}
          >
            绘本短片剧场
          </span>
        </div>

        {/* 4 幕快捷跳转胶囊 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {acts.map((act, i) => {
            const isActive = currentAct.id === act.id;
            return (
              <button
                key={act.id}
                onClick={() => {
                  jumpTo(act.start);
                  setIsPlaying(true);
                }}
                style={{
                  padding: '4px 10px',
                  borderRadius: '999px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: isActive ? '1.5px solid #d97706' : '1px solid #e2e8f0',
                  background: isActive ? '#f59e0b' : '#ffffff',
                  color: isActive ? '#ffffff' : '#64748b',
                  transition: 'all 0.15s ease',
                }}
              >
                {i + 1}. {act.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* 绘本核心舞台（带首次点击大播放遮罩提示） */}
      <div style={{ position: 'relative', background: '#f8fafc' }}>
        {renderStage({
          time,
          isPlaying,
          soundEnabled,
          jumpTo,
          pause: () => setIsPlaying(false),
          play: () => setIsPlaying(true),
        })}

        {/* 未播放且在 0 秒时的友好引导播放覆盖层 */}
        {!isPlaying && time === 0 && (
          <div
            onClick={handlePlayToggle}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.22)',
              backdropFilter: 'blur(1.5px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                border: '4px solid #ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 25px rgba(234, 88, 12, 0.4)',
              }}
            >
              <Play size={30} color="#ffffff" fill="#ffffff" style={{ marginLeft: '4px' }} />
            </div>
            <span
              style={{
                padding: '6px 16px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.96)',
                color: '#78350f',
                fontSize: '0.88rem',
                fontWeight: 800,
                boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
              }}
            >
              🎬 点击播放绘本动画短片（{Math.round(duration)}秒看懂核心奥秘）
            </span>
          </div>
        )}
      </div>

      {/* 绘本故事大字幕条 */}
      <div
        style={{
          padding: '12px 18px',
          background: '#fffbeb',
          borderTop: '1px solid #fde68a',
          minHeight: '62px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <span
          style={{
            flexShrink: 0,
            padding: '4px 10px',
            borderRadius: '8px',
            background: currentSub?.speakerColor || '#f59e0b',
            color: '#ffffff',
            fontSize: '0.78rem',
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <Sparkles size={12} />
          {currentSub?.speaker || '旁白君'}
        </span>
        <p
          style={{
            margin: 0,
            fontSize: '0.94rem',
            fontWeight: 700,
            color: '#1e293b',
            lineHeight: 1.5,
          }}
        >
          {currentSub?.text || '点击播放按钮，跟着小黄帽明明一起开启今天的方向大冒险！'}
        </p>
      </div>

      {/* 播放器底部控制条 */}
      <div
        style={{
          padding: '10px 16px',
          background: '#ffffff',
          borderTop: '1px solid #f1f5f9',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        {/* 播放与重播 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={handlePlayToggle}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '6px 14px',
              borderRadius: '8px',
              border: 'none',
              background: isPlaying ? '#ef4444' : '#f59e0b',
              color: '#ffffff',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPlaying ? '暂停' : time >= duration - 0.05 ? '重播' : '播放'}</span>
          </button>

          <button
            onClick={handleReplay}
            title="从头重放"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '6px 9px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              color: '#475569',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* 进度条 + 分幕标记点 */}
        <div style={{ flex: 1, minWidth: '180px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#64748b' }}>
            {formatSec(time)}
          </span>
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={time}
            onChange={(e) => jumpTo(Number(e.target.value))}
            style={{ flex: 1, accentColor: '#f59e0b', cursor: 'pointer' }}
          />
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#64748b' }}>
            {formatSec(duration)}
          </span>
        </div>

        {/* 倍速与声音开关 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={() => setSpeed(speed === 1 ? 1.25 : speed === 1.25 ? 0.75 : 1)}
            style={{
              padding: '5px 9px',
              borderRadius: '7px',
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              color: '#334155',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {speed}x
          </button>

          <button
            onClick={() => setSoundEnabled((s) => !s)}
            title="开关动画拟音音效"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '5px 9px',
              borderRadius: '7px',
              border: soundEnabled ? '1px solid #fbbf24' : '1px solid #cbd5e1',
              background: soundEnabled ? '#fefce8' : '#f8fafc',
              color: soundEnabled ? '#a16207' : '#64748b',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>音效</span>
          </button>

          <button
            onClick={() => {
              const next = !voiceEnabled;
              setVoiceEnabled(next);
              if (!next) stopNarration();
            }}
            title="调用浏览器自带语音朗读字幕"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '5px 9px',
              borderRadius: '7px',
              border: voiceEnabled ? '1px solid #3b82f6' : '1px solid #cbd5e1',
              background: voiceEnabled ? '#eff6ff' : '#f8fafc',
              color: voiceEnabled ? '#1d4ed8' : '#64748b',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <MessageSquare size={13} />
            <span>配音</span>
          </button>
        </div>
      </div>

      {footerExtra}
    </div>
  );
}
