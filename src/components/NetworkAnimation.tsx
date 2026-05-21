import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Router, Speaker, AirVent, Lightbulb, Mic, Fan } from 'lucide-react';
import { cn } from '../lib/utils';

interface NodeProps {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  className?: string;
  isActive?: boolean;
  style?: React.CSSProperties;
}

const Node = ({ icon, label, sublabel, className, isActive, style }: NodeProps) => (
  <div style={style} className={cn("absolute flex flex-col items-center transform -translate-x-1/2 -translate-y-1/2 z-20", className)}>
    <motion.div 
      className={cn(
        "bg-white rounded-full p-4 shadow-lg border-2 transition-colors duration-300",
        isActive ? "border-emerald-500 shadow-emerald-200" : "border-slate-200 text-slate-600"
      )}
      animate={isActive ? { scale: [1, 1.1, 1], transition: { duration: 0.5 } } : { scale: 1 }}
    >
      {React.cloneElement(icon as React.ReactElement, { 
        className: cn("w-9 h-9 transition-colors duration-300", isActive ? "text-emerald-500" : "text-slate-500") 
      })}
    </motion.div>
    <div className="mt-3 bg-slate-900/85 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-center shadow-lg">
      <p className="font-semibold text-sm whitespace-nowrap">{label}</p>
      <p className="text-[10px] text-slate-300 font-mono whitespace-nowrap mt-0.5">{sublabel}</p>
    </div>
  </div>
);

const nodes = {
  speaker: { x: 20, y: 25 },
  ac: { x: 80, y: 25 },
  router: { x: 50, y: 50 },
  fan: { x: 20, y: 75 },
  light: { x: 80, y: 75 }
};

export default function NetworkAnimation() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 15);
    }, 1800); 
    return () => clearInterval(timer);
  }, []);

  const isSpeakerActive = step === 1 || step === 2 || step === 12 || step === 13;
  const isAcActive = step === 4 || step === 8 || step === 12 || step === 13;
  const isLightActive = step === 5 || step === 6 || step === 12 || step === 13;
  const isFanActive = step === 9 || step === 10 || step === 12 || step === 13;
  const isRouterActive = step === 3 || step === 7 || step === 11 || step === 12;

  return (
    <div className="relative w-full h-[650px] bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden shadow-inner">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#slate-8000a_1px,transparent_1px),linear-gradient(to_bottom,#slate-8000a_1px,transparent_1px)] bg-[size:24px_24px] opacity-10 pointer-events-none"></div>

      <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none" style={{ overflow: 'visible' }}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <line x1={`${nodes.speaker.x}%`} y1={`${nodes.speaker.y}%`} x2={`${nodes.router.x}%`} y2={`${nodes.router.y}%`} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
        <line x1={`${nodes.ac.x}%`} y1={`${nodes.ac.y}%`} x2={`${nodes.router.x}%`} y2={`${nodes.router.y}%`} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
        <line x1={`${nodes.fan.x}%`} y1={`${nodes.fan.y}%`} x2={`${nodes.router.x}%`} y2={`${nodes.router.y}%`} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
        <line x1={`${nodes.light.x}%`} y1={`${nodes.light.y}%`} x2={`${nodes.router.x}%`} y2={`${nodes.router.y}%`} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />

        <AnimatePresence>
          {/* Phase 1: Speaker -> AC */}
          {step === 2 && (
            <motion.circle key="s2r" initial={{ cx: `${nodes.speaker.x}%`, cy: `${nodes.speaker.y}%` }} animate={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#10b981" filter="url(#glow)" />
          )}
          {step === 3 && (
            <motion.circle key="r2ac" initial={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} animate={{ cx: `${nodes.ac.x}%`, cy: `${nodes.ac.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#10b981" filter="url(#glow)" />
          )}

          {/* Phase 2: Light -> AC */}
          {step === 6 && (
            <motion.circle key="l2r" initial={{ cx: `${nodes.light.x}%`, cy: `${nodes.light.y}%` }} animate={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#34d399" filter="url(#glow)" />
          )}
          {step === 7 && (
            <motion.circle key="r2ac-lig" initial={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} animate={{ cx: `${nodes.ac.x}%`, cy: `${nodes.ac.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#34d399" filter="url(#glow)" />
          )}

          {/* Phase 3: Fan -> All */}
          {step === 10 && (
            <motion.circle key="f2r" initial={{ cx: `${nodes.fan.x}%`, cy: `${nodes.fan.y}%` }} animate={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#10b981" filter="url(#glow)" />
          )}
          {step === 11 && (
            <>
              <motion.circle key="r2ac-f" initial={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} animate={{ cx: `${nodes.ac.x}%`, cy: `${nodes.ac.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#10b981" filter="url(#glow)" />
              <motion.circle key="r2l-f" initial={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} animate={{ cx: `${nodes.light.x}%`, cy: `${nodes.light.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#10b981" filter="url(#glow)" />
              <motion.circle key="r2s-f" initial={{ cx: `${nodes.router.x}%`, cy: `${nodes.router.y}%` }} animate={{ cx: `${nodes.speaker.x}%`, cy: `${nodes.speaker.y}%` }} exit={{opacity: 0}} transition={{ duration: 1.2, ease: "easeInOut" }} r="6" fill="#10b981" filter="url(#glow)" />
            </>
          )}
        </AnimatePresence>
      </svg>

      <Node icon={<Speaker />} label="智能音箱" sublabel="具备 Matter 控制器功能" style={{ left: `${nodes.speaker.x}%`, top: `${nodes.speaker.y}%` }} isActive={isSpeakerActive} />
      <Node icon={<AirVent />} label="智能空调" sublabel="原生 Matter 节点" style={{ left: `${nodes.ac.x}%`, top: `${nodes.ac.y}%` }} isActive={isAcActive} />
      <Node icon={<Router />} label="家庭路由器" sublabel="局域网通信枢纽" style={{ left: `${nodes.router.x}%`, top: `${nodes.router.y}%` }} isActive={isRouterActive} />
      <Node icon={<Fan />} label="离线语音风扇" sublabel="内置 Matter 控制器" style={{ left: `${nodes.fan.x}%`, top: `${nodes.fan.y}%` }} isActive={isFanActive} />
      <Node icon={<Lightbulb />} label="语音卧室灯" sublabel="内置 Matter 控制器" style={{ left: `${nodes.light.x}%`, top: `${nodes.light.y}%` }} isActive={isLightActive} />

      {/* Voice Tooltips */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="absolute z-30 transform -translate-y-full -translate-x-1/2"
            style={{ left: `${nodes.speaker.x}%`, top: `calc(${nodes.speaker.y}% - 60px)` }}>
            <div className="bg-emerald-500 text-white px-4 py-2 rounded-2xl rounded-br-sm shadow-xl flex items-center gap-2 whitespace-nowrap">
              <Mic size={16} /><span className="text-sm font-medium">"打开空调"</span>
            </div>
          </motion.div>
        )}
        {step === 5 && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="absolute z-30 transform -translate-y-full -translate-x-1/2"
            style={{ left: `${nodes.light.x}%`, top: `calc(${nodes.light.y}% - 60px)` }}>
            <div className="bg-teal-500 text-white px-4 py-2 rounded-2xl rounded-br-sm shadow-xl flex items-center gap-2 whitespace-nowrap">
              <Mic size={16} /><span className="text-sm font-medium">"帮我把空调打开"</span>
            </div>
          </motion.div>
        )}
        {step === 9 && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="absolute z-30 transform -translate-y-full -translate-x-1/2"
            style={{ left: `${nodes.fan.x}%`, top: `calc(${nodes.fan.y}% - 60px)` }}>
            <div className="bg-emerald-500 text-white px-4 py-2 rounded-2xl rounded-bl-sm shadow-xl flex items-center gap-2 whitespace-nowrap">
              <Mic size={16} /><span className="text-sm font-medium">"关闭全屋设备"</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur border border-slate-200 px-6 py-4 rounded-full flex flex-wrap max-sm:flex-col sm:gap-6 shadow-sm z-30 w-11/12 max-w-3xl justify-center font-medium text-sm">
        <div className="flex gap-2 items-center">
            {step < 5 ? <span className="text-emerald-600 drop-shadow-sm font-bold">▶ 1. 音箱发指令给空调</span> : <span className="text-slate-400 font-normal">1. 音箱发指令给空调</span>}
        </div>
        <div className="hidden sm:block w-px h-5 bg-slate-200"></div>
        <div className="flex gap-2 items-center">
            {step >= 5 && step < 9 ? <span className="text-teal-600 drop-shadow-sm font-bold">▶ 2. 语音灯直接控制空调</span> : <span className="text-slate-400 font-normal">2. 语音灯直接控制空调</span>}
        </div>
        <div className="hidden sm:block w-px h-5 bg-slate-200"></div>
        <div className="flex gap-2 items-center">
            {step >= 9 && step <= 13 ? <span className="text-emerald-600 drop-shadow-sm font-bold">▶ 3. 离线风扇群发控制</span> : <span className="text-slate-400 font-normal">3. 离线风扇群发控制</span>}
        </div>
      </div>
    </div>
  );
}
