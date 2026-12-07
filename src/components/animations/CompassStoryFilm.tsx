'use client';

import React, { useState } from 'react';
import StoryTimelinePlayer, {
  StoryAct,
  StorySoundCue,
  StorySubtitleCue,
} from './story/StoryTimelinePlayer';
import StickFigureActor, {
  clamp01,
  easeInOut,
  getPresetPose,
  interpolatePose,
  lerp,
  StickExpression,
  StickFacing,
  StickPose,
} from './story/StickFigureActor';
import { playStorySound } from './story/soundEffects';

const FILM_DURATION = 48;

const ACTS: StoryAct[] = [
  { id: 'act1', title: '迎着太阳走', start: 0, end: 12 },
  { id: 'act2', title: '转晕大翻车', start: 12, end: 25 },
  { id: 'act3', title: '顺时针与变地图', start: 25, end: 39 },
  { id: 'act4', title: '北极星终极关', start: 39, end: 48 },
];

const SUBTITLES: StorySubtitleCue[] = [
  {
    start: 0,
    end: 4.3,
    speaker: '旁白君',
    speakerColor: '#f59e0b',
    text: '清晨太阳升起来啦！小黄帽明明背着书包，高高兴兴走在上学路上……',
  },
  {
    start: 4.3,
    end: 7.5,
    speaker: '明明',
    speakerColor: '#2563eb',
    text: '“哇！早晨太阳从这边升起，我面向着太阳——前面一定是【东】，后背就是【西】！”',
  },
  {
    start: 7.5,
    end: 12,
    speaker: '明明',
    speakerColor: '#2563eb',
    text: '“张开双臂记住啦：面向东时，左手指向【北】，右手指向【南】！”',
  },
  {
    start: 12,
    end: 14.5,
    speaker: '体育老师',
    speakerColor: '#059669',
    text: '“嘟——！立正！全体同学注意，向右转（面朝正南）！”',
  },
  {
    start: 14.5,
    end: 18.2,
    speaker: '明明（得意）',
    speakerColor: '#2563eb',
    text: '“老师问左手是哪边？我背过‘左西右东’！所以我的左手指向……【西】！”',
  },
  {
    start: 18.2,
    end: 21.5,
    speaker: '太阳公公',
    speakerColor: '#ea580c',
    text: '“喂！明明同学快醒醒！我可是一直挂在【东边】没搬家，你左手明明正指着我呢！”',
  },
  {
    start: 21.5,
    end: 25,
    speaker: '明明（转晕）',
    speakerColor: '#ef4444',
    text: '“哎哟！明明背熟了‘左西右东’，为什么一转身就全乱套了呀？？”',
  },
  {
    start: 25,
    end: 27.5,
    speaker: '小灯泡老师',
    speakerColor: '#ca8a04',
    text: '“叮咚！‘左西右东’只是平铺地图的规矩！在操场上，要靠不会乱跑的【顺时针铁律】！”',
  },
  {
    start: 27.5,
    end: 33,
    speaker: '小灯泡老师',
    speakerColor: '#ca8a04',
    text: '“看脚下时钟！顺时针转一圈永远是：东 ➔ 南 ➔ 西 ➔ 北！面向东往右转，下一步就是南！”',
  },
  {
    start: 33,
    end: 39,
    speaker: '明明',
    speakerColor: '#7c3aed',
    text: '“魔法拍扁变地图！把【北】摆在最上方，就成了‘上北下南，左西右东’！面向南要记得转试卷哦！”',
  },
  {
    start: 39,
    end: 44.5,
    speaker: '旁白君',
    speakerColor: '#3b82f6',
    text: '夜晚星星亮起，面对正北的北极星时，左手西、右手东，正好和地图完全一样！',
  },
  {
    start: 44.5,
    end: 48,
    speaker: '闯关挑战',
    speakerColor: '#10b981',
    text: '最后一关考考你！帮明明选对方向，就可以去罗盘实验室亲自操练啦！',
  },
];

const SOUND_CUES: StorySoundCue[] = [
  { time: 0.5, sound: 'step' },
  { time: 1.3, sound: 'step' },
  { time: 2.1, sound: 'step' },
  { time: 2.9, sound: 'step' },
  { time: 3.7, sound: 'step' },
  { time: 7.4, sound: 'sparkle' },
  { time: 12.2, sound: 'turn' },
  { time: 18.2, sound: 'wrong' },
  { time: 25.1, sound: 'bulb' },
  { time: 28.0, sound: 'step' },
  { time: 29.3, sound: 'step' },
  { time: 30.6, sound: 'step' },
  { time: 31.9, sound: 'step' },
  { time: 33.4, sound: 'sparkle' },
  { time: 39.2, sound: 'sparkle' },
  { time: 44.6, sound: 'celebrate' },
];

interface CompassStoryFilmProps {
  onSwitchToLab?: () => void;
}

export default function CompassStoryFilm({ onSwitchToLab }: CompassStoryFilmProps) {
  const [quizChoice, setQuizChoice] = useState<string | null>(null);

  return (
    <StoryTimelinePlayer
      title="《小黄帽明明上学记》：认识东南西北"
      duration={FILM_DURATION}
      acts={ACTS}
      subtitles={SUBTITLES}
      soundCues={SOUND_CUES}
      autoPauseAt={46.5}
      renderStage={({ time, soundEnabled }) => {
        // ============================================================
        // 1. 根据当前时间 t 计算背景气氛（晨曦 -> 白天操场 -> 星空夜晚）
        // ============================================================
        const isNight = time >= 39;
        const nightBlend = easeInOut(clamp01((time - 38.5) / 1.4));

        // ============================================================
        // 2. 计算火柴人主角明明的位置、朝向、动作与表情插值
        // ============================================================
        let actorX = 330;
        let actorY = 296;
        let actorScale = 1.15;
        let facing: StickFacing = 'right';
        let expression: StickExpression = 'happy';
        let pose: StickPose = getPresetPose('idle', time);

        let showBackpack = true;
        let showPaperNote = false;
        let showBulb = false;
        let showQuestionMarks = false;
        let showMagicWand = false;
        let leftWristTag: string | undefined;
        let rightWristTag: string | undefined;
        let bubbleText: string | undefined;
        let bubbleTone: 'normal' | 'warn' | 'eureka' = 'normal';

        if (time < 4.3) {
          // 第1幕a：清晨蹦蹦跳跳走向太阳
          const p = easeInOut(clamp01(time / 4.2));
          actorX = lerp(95, 310, p);
          facing = 'right';
          pose = getPresetPose('walk', time);
          if (time > 1.2) bubbleText = '早安太阳公公！';
        } else if (time < 7.5) {
          // 第1幕b：停步遮额望日
          actorX = 310;
          facing = 'right';
          pose = interpolatePose(
            getPresetPose('walk', 4.3),
            getPresetPose('shade-eyes', time),
            (time - 4.3) / 0.5
          );
          expression = 'curious';
          bubbleText = '太阳升起，前面是【东】！';
        } else if (time < 12) {
          // 第1幕c：张开双臂演示前后左右=东西南北
          actorX = 330;
          facing = 'front';
          pose = interpolatePose(
            getPresetPose('shade-eyes', 7.5),
            getPresetPose('cross-arms', time),
            (time - 7.5) / 0.5
          );
          expression = 'happy';
          leftWristTag = '左=北';
          rightWristTag = '右=南';
          bubbleText = '前东后西 · 左北右南！';
        } else if (time < 14.5) {
          // 第2幕a：体育课敬礼向右转！
          actorX = 340;
          facing = time < 13.3 ? 'right' : 'front';
          pose = interpolatePose(
            getPresetPose('cross-arms', 12),
            getPresetPose('salute', time),
            (time - 12) / 0.45
          );
          expression = 'proud';
          bubbleText = time >= 13.3 ? '向右转！现在面向【南】' : '立正！';
        } else if (time < 18.2) {
          // 第2幕b：掏小纸条自信指错方向
          actorX = 340;
          facing = 'front';
          pose = interpolatePose(
            getPresetPose('salute', 14.5),
            getPresetPose('point-left-proud', time),
            (time - 14.5) / 0.45
          );
          expression = 'proud';
          showPaperNote = true;
          leftWristTag = '左手→?';
          bubbleText = '左西右东！左手是西！';
        } else if (time < 21.5) {
          // 第2幕c：大翻车警报响起！太阳吐槽
          actorX = 340;
          facing = 'front';
          pose = getPresetPose('point-left-proud', time);
          expression = 'shocked';
          showPaperNote = true;
          leftWristTag = '指到东了!';
          bubbleText = '咦？！怎么指到太阳了！';
          bubbleTone = 'warn';
        } else if (time < 25) {
          // 第2幕d：晕头转向摔屁股墩
          actorX = 340;
          facing = 'front';
          pose = interpolatePose(
            getPresetPose('point-left-proud', 21.5),
            getPresetPose('dizzy-sit', time),
            (time - 21.5) / 0.45
          );
          expression = 'dizzy';
          showQuestionMarks = true;
          bubbleText = '头好晕！口诀咋失灵了？';
          bubbleTone = 'warn';
        } else if (time < 27.5) {
          // 第3幕a：灵感小灯泡“叮！”亮起
          actorX = 340;
          facing = 'front';
          pose = interpolatePose(
            getPresetPose('dizzy-sit', 25),
            getPresetPose('idle', time),
            (time - 25) / 0.45
          );
          expression = 'eureka';
          showBulb = true;
          bubbleText = '叮！我想通啦！';
          bubbleTone = 'eureka';
        } else if (time < 33) {
          // 第3幕b：脚下顺时针黄金罗盘觉醒
          actorX = 200;
          actorY = 294;
          actorScale = 1.05;
          facing = 'right';
          pose = getPresetPose('cross-arms', time);
          expression = 'happy';
          bubbleText = '顺时针：东 ➔ 南 ➔ 西 ➔ 北！';
          bubbleTone = 'eureka';
        } else if (time < 39) {
          // 第3幕c：魔法棒拍扁变成纸面地图
          actorX = 165;
          actorY = 294;
          actorScale = 1.05;
          facing = 'right';
          pose = getPresetPose('magic-wand', time);
          expression = 'proud';
          showMagicWand = true;
          bubbleText = '魔法变地图：上北下南！';
          bubbleTone = 'eureka';
        } else if (time < 44.5) {
          // 第4幕a：星空下背对屏幕望向北极星
          actorX = 360;
          actorY = 300;
          actorScale = 1.15;
          facing = time < 42.2 ? 'back' : 'front';
          pose =
            time < 42.2
              ? getPresetPose('cross-arms', time)
              : getPresetPose('jump-yay', time);
          expression = 'happy';
          leftWristTag = time < 42.2 ? '左=西' : undefined;
          rightWristTag = time < 42.2 ? '右=东' : undefined;
          bubbleText = time < 42.2 ? '面对北极星，左西右东！' : '太棒啦，方向全学会！';
        } else {
          // 第4幕b：片尾互动小挑战
          actorX = 145;
          actorY = 300;
          actorScale = 1.1;
          facing = 'right';
          pose =
            quizChoice === 'north'
              ? getPresetPose('jump-yay', time)
              : getPresetPose('idle', time);
          expression = quizChoice === 'north' ? 'proud' : 'curious';
          bubbleText =
            quizChoice === 'north'
              ? '耶！答对啦！面西右转是北！'
              : quizChoice
              ? '提示：顺时针西后面是？'
              : '最后考考你哦！';
          bubbleTone = quizChoice === 'north' ? 'eureka' : 'normal';
        }

        // Act 3 顺时针指针高亮进度（27.5s ~ 33s）
        const activeClockIdx =
          time >= 27.5 && time < 33 ? Math.floor((time - 27.5) / 1.35) % 4 : -1;
        const clockAngleDeg =
          time >= 27.5 && time < 33 ? ((time - 27.5) / 5.4) * 360 : 0;

        // Act 3 地图拍扁过渡比例（33.5s ~ 35.5s）
        const mapMorphProgress = easeInOut(clamp01((time - 33.5) / 1.5));

        return (
          <div style={{ position: 'relative', width: '100%' }}>
            <svg viewBox="0 0 720 380" width="100%" style={{ display: 'block', userSelect: 'none' }}>
              <defs>
                {/* 绘本暖阳晨曦天空 */}
                <linearGradient id="morningSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#bae6fd" />
                  <stop offset="65%" stopColor="#fef9c3" />
                  <stop offset="100%" stopColor="#fde68a" />
                </linearGradient>
                {/* 绘本星空夜景 */}
                <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="65%" stopColor="#1e3a8a" />
                  <stop offset="100%" stopColor="#312e81" />
                </linearGradient>
                {/* 草地坡面 */}
                <linearGradient id="grassHill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#86efac" />
                  <stop offset="100%" stopColor="#4ade80" />
                </linearGradient>
              </defs>

              {/* ================= 天空背景层 ================= */}
              <rect width="720" height="380" fill="url(#morningSky)" />
              <rect width="720" height="380" fill="url(#nightSky)" opacity={nightBlend} />

              {/* 夜晚闪烁星群 & 北极星（Act 4） */}
              {isNight && (
                <g opacity={nightBlend}>
                  {[
                    [85, 55],
                    [150, 90],
                    [235, 42],
                    [490, 52],
                    [585, 85],
                    [655, 48],
                    [125, 145],
                    [615, 142],
                  ].map(([sx, sy], i) => (
                    <circle
                      key={i}
                      cx={sx}
                      cy={sy}
                      r={1.8 + (Math.sin(time * 3 + i) + 1) * 0.9}
                      fill="#fef08a"
                      opacity={0.55 + Math.sin(time * 2.5 + i) * 0.35}
                    />
                  ))}

                  {/* 超级闪耀的北极星（位于画布上方正北） */}
                  <g transform={`translate(360, 62) scale(${1 + Math.sin(time * 4) * 0.08})`}>
                    <circle cx="0" cy="0" r="28" fill="#fef08a" fillOpacity="0.22" />
                    <polygon
                      points="0,-22 5,-6 22,0 5,6 0,22 -5,6 -22,0 -5,-6"
                      fill="#fde047"
                      stroke="#ca8a04"
                      strokeWidth="1.5"
                    />
                    <rect x="-42" y="26" width="84" height="20" rx="10" fill="#1e40af" stroke="#93c5fd" strokeWidth="1.5" />
                    <text x="0" y="39.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
                      ⭐ 正北：北极星
                    </text>
                  </g>
                </g>
              )}

              {/* 白天绘本软绵绵白云 */}
              {!isNight && (
                <g opacity={1 - nightBlend * 0.9}>
                  <g transform={`translate(${120 + Math.sin(time * 0.3) * 14}, 64)`}>
                    <ellipse cx="0" cy="0" rx="34" ry="15" fill="#ffffff" fillOpacity="0.9" />
                    <ellipse cx="-20" cy="5" rx="22" ry="12" fill="#ffffff" fillOpacity="0.9" />
                    <ellipse cx="22" cy="5" rx="22" ry="12" fill="#ffffff" fillOpacity="0.9" />
                  </g>
                  <g transform={`translate(${430 + Math.cos(time * 0.25) * 12}, 54)`}>
                    <ellipse cx="0" cy="0" rx="28" ry="13" fill="#ffffff" fillOpacity="0.85" />
                    <ellipse cx="-18" cy="4" rx="18" ry="10" fill="#ffffff" fillOpacity="0.85" />
                    <ellipse cx="18" cy="4" rx="18" ry="10" fill="#ffffff" fillOpacity="0.85" />
                  </g>
                </g>
              )}

              {/* 远方绘本小红顶学校与树木 */}
              <path
                d="M 0 265 Q 180 232 380 258 T 720 248 L 720 380 L 0 380 Z"
                fill={isNight ? '#1e293b' : '#bbf7d0'}
              />
              {/* 卡通小红顶校舍（左侧背景） */}
              <g transform="translate(52, 200)" opacity={isNight ? 0.5 : 0.92}>
                <rect x="0" y="20" width="76" height="44" rx="4" fill="#fff7ed" stroke="#94a3b8" strokeWidth="2" />
                <polygon points="-6,20 38,-6 82,20" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
                <rect x="28" y="38" width="20" height="26" rx="3" fill="#93c5fd" stroke="#475569" strokeWidth="1.5" />
                <text x="38" y="14" textAnchor="middle" fontSize="10">🏫</text>
              </g>

              {/* 前景草地与学校操场 */}
              <path
                d="M 0 278 Q 360 264 720 278 L 720 380 L 0 380 Z"
                fill={isNight ? '#064e3b' : 'url(#grassHill)'}
              />
              {/* 操场浅黄跑道带 */}
              <rect
                x="35"
                y="292"
                width="650"
                height="42"
                rx="21"
                fill={isNight ? '#065f46' : '#fef3c7'}
                fillOpacity={isNight ? 0.65 : 0.85}
                stroke={isNight ? '#10b981' : '#fcd34d'}
                strokeWidth="2"
              />

              {/* ================= 东方微笑太阳公公（Act 1~3 始终固定在右侧东方！） ================= */}
              {time < 39.2 && (
                <g
                  transform={`translate(646, ${time < 4 ? lerp(175, 118, time / 4) : 118})`}
                  opacity={1 - nightBlend}
                >
                  {/* 旋转光芒 */}
                  <g transform={`rotate(${time * 22})`}>
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <line
                        key={idx}
                        x1="0"
                        y1="-42"
                        x2="0"
                        y2="-54"
                        stroke="#f59e0b"
                        strokeWidth="4"
                        strokeLinecap="round"
                        transform={`rotate(${idx * 30})`}
                      />
                    ))}
                  </g>
                  <circle cx="0" cy="0" r="34" fill="#fde047" stroke="#f59e0b" strokeWidth="3" />
                  {/* 太阳公公表情（Act 2 翻车时流汗大喊！） */}
                  <circle cx="-10" cy="-5" r="3" fill="#78350f" />
                  <circle cx="10" cy="-5" r="3" fill="#78350f" />
                  {time >= 18.2 && time < 25 ? (
                    <>
                      {/* 焦急张嘴 + 汗滴 */}
                      <ellipse cx="0" cy="9" rx="5" ry="6" fill="#ef4444" />
                      <path d="M 21 -14 Q 26 -6 21 -2 Q 16 -6 21 -14 Z" fill="#38bdf8" />
                    </>
                  ) : (
                    <path d="M -9 6 Q 0 14 9 6" fill="none" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
                  )}
                  <rect x="-34" y="40" width="68" height="21" rx="10" fill="#ea580c" />
                  <text x="0" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
                    ☀️ 正东方
                  </text>
                </g>
              )}

              {/* ================= Act 1 (7.5~12s) 清晰四方向标注牌 ================= */}
              {time >= 7.5 && time < 12 && (
                <g>
                  <g transform="translate(330, 88)">
                    <rect x="-46" y="-14" width="92" height="28" rx="12" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">
                      左手 ➔ ⭐ 北
                    </text>
                  </g>
                  <g transform="translate(330, 344)">
                    <rect x="-46" y="-14" width="92" height="28" rx="12" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b91c1c">
                      右手 ➔ 🔥 南
                    </text>
                  </g>
                  <g transform="translate(150, 210)">
                    <rect x="-46" y="-14" width="92" height="28" rx="12" fill="#faf5ff" stroke="#a855f7" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7e22ce">
                      后背 ➔ 🌅 西
                    </text>
                  </g>
                  <g transform="translate(505, 210)">
                    <rect x="-46" y="-14" width="92" height="28" rx="12" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">
                      面对 ➔ ☀️ 东
                    </text>
                  </g>
                </g>
              )}

              {/* ================= Act 2 (12~25s) 体育老师哨声 & 翻车大红叉 ================= */}
              {time >= 12 && time < 15.5 && (
                <g transform="translate(155, 76)">
                  <rect x="-92" y="-22" width="184" height="44" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
                  <text x="0" y="5" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#065f46">
                    📣 体育老师：向右转！
                  </text>
                </g>
              )}

              {time >= 18.2 && time < 24.8 && (
                <g transform="translate(495, 200)">
                  <rect x="-92" y="-22" width="184" height="42" rx="12" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" />
                  <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill="#dc2626">
                    ❌ 错啦！太阳还在东边！
                  </text>
                </g>
              )}

              {/* ================= Act 3a (27.5~33s) 顺时针黄金十字罗盘演示 ================= */}
              {time >= 27.5 && time < 33 && (
                <g transform="translate(475, 192)">
                  <circle cx="0" cy="0" r="102" fill="#ffffff" fillOpacity="0.92" stroke="#f59e0b" strokeWidth="4" />
                  <circle cx="0" cy="0" r="88" fill="none" stroke="#fde68a" strokeWidth="2" strokeDasharray="5 4" />
                  {/* 旋转顺时针指针（从右东 90° 出发顺时针走一圈） */}
                  <g transform={`rotate(${90 + clockAngleDeg})`}>
                    <line x1="0" y1="0" x2="0" y2="-66" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
                    <polygon points="0,-76 -8,-60 8,-60" fill="#ea580c" />
                  </g>
                  <circle cx="0" cy="0" r="8" fill="#d97706" />

                  {/* 四个顺时针方向节点：0:东, 1:南, 2:西, 3:北 */}
                  {[
                    { label: '1.东 ☀️', x: 78, y: 0, bg: '#fef3c7', border: '#d97706', txt: '#92400e' },
                    { label: '2.南 🔥', x: 0, y: 78, bg: '#fee2e2', border: '#ef4444', txt: '#991b1b' },
                    { label: '3.西 🌅', x: -78, y: 0, bg: '#f3e8ff', border: '#a855f7', txt: '#6b21a8' },
                    { label: '4.北 ⭐', x: 0, y: -78, bg: '#dbeafe', border: '#3b82f6', txt: '#1e40af' },
                  ].map((item, idx) => {
                    const active = activeClockIdx === idx;
                    return (
                      <g
                        key={item.label}
                        transform={`translate(${item.x}, ${item.y}) scale(${active ? 1.18 : 1})`}
                      >
                        <rect
                          x="-34"
                          y="-14"
                          width="68"
                          height="28"
                          rx="10"
                          fill={active ? item.border : item.bg}
                          stroke={item.border}
                          strokeWidth="2.5"
                        />
                        <text
                          x="0"
                          y="4.5"
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight="900"
                          fill={active ? '#ffffff' : item.txt}
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                  <text x="0" y="124" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#78350f">
                    🔄 顺时针永远转出：东 ➔ 南 ➔ 西 ➔ 北！
                  </text>
                </g>
              )}

              {/* ================= Act 3b (33~39s) 魔法拍扁变“上北下南”绘本地图 ================= */}
              {time >= 33 && time < 39 && (
                <g transform={`translate(468, 190)`}>
                  {/* 魔法光环 */}
                  <circle
                    cx="0"
                    cy="0"
                    r={lerp(60, 128, mapMorphProgress)}
                    fill="#fef08a"
                    fillOpacity={0.35 * (1 - mapMorphProgress * 0.5)}
                  />
                  {/* 立体地盘压扁成纸面绘本地图 */}
                  <g transform={`scale(1, ${lerp(0.65, 1, mapMorphProgress)})`}>
                    <rect
                      x="-128"
                      y="-112"
                      width="256"
                      height="224"
                      rx="16"
                      fill="#fffbeb"
                      stroke="#d97706"
                      strokeWidth="3.5"
                    />
                    <text x="0" y="-88" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#92400e">
                      🗺️ 纸上地图规则：上北下南 · 左西右东
                    </text>

                    {/* 北 */}
                    <rect x="-46" y="-76" width="92" height="36" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
                    <text x="0" y="-54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">
                      🐼 动物园 (上北)
                    </text>
                    {/* 西 */}
                    <rect x="-116" y="-18" width="76" height="38" rx="10" fill="#faf5ff" stroke="#a855f7" strokeWidth="2" />
                    <text x="-78" y="5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7e22ce">
                      🎨 左西
                    </text>
                    {/* 中心学校 */}
                    <rect x="-32" y="-18" width="64" height="38" rx="10" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
                    <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fill="#713f12">
                      🏫 学校
                    </text>
                    {/* 东 */}
                    <rect x="40" y="-18" width="76" height="38" rx="10" fill="#fefce8" stroke="#eab308" strokeWidth="2" />
                    <text x="78" y="5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#a16207">
                      📚 右东
                    </text>
                    {/* 南 */}
                    <rect x="-46" y="42" width="92" height="36" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
                    <text x="0" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b91c1c">
                      ⚽ 体育馆 (下南)
                    </text>
                  </g>
                </g>
              )}

              {/* ================= 主角小黄帽明明（SVG 骨骼插值演员） ================= */}
              <StickFigureActor
                x={actorX}
                y={actorY}
                scale={actorScale}
                facing={facing}
                pose={pose}
                expression={expression}
                time={time}
                showBackpack={showBackpack}
                showPaperNote={showPaperNote}
                showBulb={showBulb}
                showQuestionMarks={showQuestionMarks}
                showMagicWand={showMagicWand}
                leftWristTag={leftWristTag}
                rightWristTag={rightWristTag}
                bubbleText={bubbleText}
                bubbleTone={bubbleTone}
              />
            </svg>

            {/* ================= Act 4 片尾互动挑战卡片（44.5s 后弹出） ================= */}
            {time >= 44.5 && (
              <div
                style={{
                  position: 'absolute',
                  right: '24px',
                  top: '28px',
                  width: 'min(420px, calc(100% - 48px))',
                  background: 'rgba(255, 253, 247, 0.96)',
                  borderRadius: '16px',
                  border: '2.5px solid #fbbf24',
                  padding: '16px 18px',
                  boxShadow: '0 12px 30px rgba(15, 23, 42, 0.28)',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#d97706', marginBottom: '6px' }}>
                  🎯 动画随堂挑战（点一点试试！）
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.5, marginBottom: '12px' }}>
                  傍晚明明面对着落下的夕阳（面朝【西】），现在向右转 90°，他面向哪一面？
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '10px' }}>
                  {[
                    { id: 'east', label: '东 ☀️' },
                    { id: 'south', label: '南 🔥' },
                    { id: 'west', label: '西 🌅' },
                    { id: 'north', label: '北 ⭐' },
                  ].map((opt) => {
                    const isPicked = quizChoice === opt.id;
                    const isRight = opt.id === 'north';
                    return (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setQuizChoice(opt.id);
                          playStorySound(isRight ? 'celebrate' : 'wrong', soundEnabled);
                        }}
                        style={{
                          padding: '8px 6px',
                          borderRadius: '10px',
                          fontSize: '0.88rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          border: isPicked
                            ? isRight
                              ? '2px solid #10b981'
                              : '2px solid #ef4444'
                            : '1.5px solid #cbd5e1',
                          background: isPicked
                            ? isRight
                              ? '#ecfdf5'
                              : '#fef2f2'
                            : '#ffffff',
                          color: isPicked ? (isRight ? '#047857' : '#b91c1c') : '#1e293b',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {quizChoice && (
                  <div
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: quizChoice === 'north' ? '#ecfdf5' : '#fffbeb',
                      color: quizChoice === 'north' ? '#065f46' : '#92400e',
                      marginBottom: onSwitchToLab ? '10px' : '0',
                    }}
                  >
                    {quizChoice === 'north'
                      ? '🎉 太厉害啦！按顺时针“东 ➔ 南 ➔ 西 ➔ 北”，西的右边正是【北】！'
                      : '💡 再想一下：时钟顺时针顺序是“东 ➔ 南 ➔ 西 ➔ 北”，面向西向右（顺时针）转一格是哪儿？'}
                  </div>
                )}

                {onSwitchToLab && (
                  <button
                    onClick={onSwitchToLab}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)',
                      color: '#ffffff',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    🧭 去“操场实景罗盘”自己动手转转看 →
                  </button>
                )}
              </div>
            )}
          </div>
        );
      }}
    />
  );
}
