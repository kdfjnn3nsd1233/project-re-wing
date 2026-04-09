import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Map as MapIcon, 
  BookOpen, 
  Bell, 
  User, 
  Scan, 
  Wind, 
  Navigation, 
  Zap,
  CheckCircle2,
  Share2,
  Trophy,
  Info,
  ShieldAlert,
  ShieldCheck,
  X,
  MessageSquare,
  Move,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Lock
} from 'lucide-react';
import { cn } from './lib/utils';
import { BIRDS, MIGRATION_NODES, ACHIEVEMENTS, MIGRATION_NEWS } from './constants';
import { Bird, MigrationNode, Achievement } from './types';
import { ParticleBird } from './components/ParticleBird';
import GlobeMap from './components/GlobeMap';

// --- Custom Hook for Long Press ---
function useLongPress(onLongPress: () => void, onClick: () => void, ms = 500) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPressActive = useRef(false);

  const start = useCallback(() => {
    isLongPressActive.current = false;
    timerRef.current = setTimeout(() => {
      isLongPressActive.current = true;
      onLongPress();
    }, ms);
  }, [onLongPress, ms]);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      if (!isLongPressActive.current) {
        onClick();
      }
    }
  }, [onClick]);

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: stop,
    onTouchStart: start,
    onTouchEnd: stop,
  };
}

// --- Components ---

import { DynamicBackground } from './components/DynamicBackground';
import { Onboarding } from './components/Onboarding';

const TabBar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: HomeIcon, label: '首页' },
    { id: 'map', icon: MapIcon, label: '地图' },
    { id: 'encyclopedia', icon: BookOpen, label: '图鉴' },
    { id: 'messages', icon: Bell, label: '消息' },
    { id: 'profile', icon: User, label: '我的' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 pointer-events-none">
      {/* Artistic Particle Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-pure-black via-pure-black/80 to-transparent"></div>
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-migration-blue-glow/40 rounded-full"
            animate={{
              y: [0, -30 - Math.random() * 40],
              x: Math.random() * 40 - 20,
              opacity: [0, 0.8, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeOut"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 20}px`
            }}
          />
        ))}
      </div>

      <div className="relative pointer-events-auto glass-card mx-6 mb-8 rounded-[32px] border border-white/10 px-2 py-3 flex justify-between items-center bg-white/[0.03] backdrop-blur-2xl shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex-1 flex flex-col items-center gap-1.5 transition-all duration-500 z-10 group"
            >
              <div className="relative">
                <tab.icon 
                  size={22} 
                  strokeWidth={isActive ? 2.5 : 1.5} 
                  className={cn(
                    "transition-all duration-500 relative z-10",
                    isActive ? "text-white scale-110" : "text-white/40 group-hover:text-white/70"
                  )} 
                />
                {isActive && (
                  <motion.div 
                    layoutId="activeIconGlow"
                    className="absolute inset-0 bg-migration-blue-glow/50 blur-md rounded-full"
                  />
                )}
              </div>
              <span className={cn(
                "text-[9px] font-bold tracking-widest transition-all duration-500",
                isActive ? "text-migration-blue-glow" : "text-white/30 group-hover:text-white/50"
              )}>
                {tab.label}
              </span>
              
              {isActive && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-1 rounded-t-full bg-migration-blue-glow shadow-[0_0_10px_rgba(44,116,179,1)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// --- NFC Adoption Flow Component ---
const NFCAdoptionFlow = ({ bird, onComplete, onCancel, onShowProgress }: { bird: Bird, onComplete: () => void, onCancel: () => void, onShowProgress: () => void }) => {
  const [step, setStep] = useState<'intro' | 'scanning' | 'success'>('intro');

  useEffect(() => {
    if (step === 'scanning') {
      const timer = setTimeout(() => setStep('success'), 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-pure-black/90 backdrop-blur-xl"
        onClick={onCancel}
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-md glass-card rounded-[40px] p-8 border-white/10 overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center space-y-6"
            >
              <div className="w-24 h-24 mx-auto bg-migration-blue-glow/20 rounded-full flex items-center justify-center">
                <Scan size={40} className="text-migration-blue-glow animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="ritual-text text-2xl font-bold text-white">开启领养之旅</h3>
                <p className="text-sm text-white/60">请准备好您的 NFC 智能脚环或识别卡，靠近手机背面进行感应。</p>
              </div>
              <button 
                onClick={() => setStep('scanning')}
                className="w-full py-4 bg-migration-blue-glow text-pure-black font-bold rounded-2xl hover:brightness-110 transition-all"
              >
                开始感应
              </button>
            </motion.div>
          )}

          {step === 'scanning' && (
            <motion.div 
              key="scanning"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center space-y-8 py-10"
            >
              <div className="relative w-32 h-32 mx-auto">
                <motion.div 
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-migration-blue-glow rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap size={48} className="text-white animate-bounce" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="ritual-text text-xl font-bold text-white">正在识别 NFC 信号...</h3>
                <p className="text-sm text-white/40">请勿移开感应设备</p>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="w-24 h-24 mx-auto bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle2 size={48} className="text-green-500" />
              </div>
              <div className="space-y-2">
                <h3 className="ritual-text text-2xl font-bold text-white">领养成功！</h3>
                <p className="text-sm text-white/60">您已成功与 <span className="text-migration-blue-glow font-bold">{bird.name}</span> 建立生命连接。</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4">
                <img 
                  src={bird.avatar25d} 
                  className="w-12 h-12 rounded-full object-cover" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                  }}
                />
                <div className="text-left">
                  <div className="text-xs text-white/40">领养编号</div>
                  <div className="text-sm font-mono text-white">BIRD-NFC-{bird.id}-2026</div>
                </div>
              </div>
              <button 
                onClick={onComplete}
                className="w-full py-4 bg-white text-pure-black font-bold rounded-2xl hover:bg-white/90 transition-all"
              >
                进入我的鸟世界
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const HomePage = ({ 
  bird, 
  onLongPress, 
  onShowProgress, 
  onShowDetail,
  onNextBird,
  onPrevBird,
  hasMultipleBirds
}: { 
  bird: Bird, 
  onLongPress: () => void, 
  onShowProgress: () => void,
  onShowDetail: () => void,
  onNextBird: () => void,
  onPrevBird: () => void,
  hasMultipleBirds: boolean
}) => {
  const [stateIndex, setStateIndex] = useState(0);
  const currentState = bird.flightStates[stateIndex];

  const playSound = useCallback((type: 'bird' | 'touch') => {
    // Placeholder for actual audio playback
    console.log(`Playing ${type} sound`);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setStateIndex((prev) => (prev + 1) % bird.flightStates.length);
      playSound('bird');
    }, 8000); // Auto transition every 8 seconds
    return () => clearInterval(timer);
  }, [bird.flightStates.length, playSound]);

  const nextState = () => {
    setStateIndex((prev) => (prev + 1) % bird.flightStates.length);
    playSound('touch');
    playSound('bird');
  };

  const isNight = useMemo(() => {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6;
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-40 pt-8 px-6 relative min-h-screen"
    >
      <DynamicBackground type={bird.backgroundType || 'default'} isNight={isNight} />

      <div className="relative z-10">
        <header className="mb-12">
          <h1 className="ritual-text text-3xl font-bold text-white leading-none">飞鸟迁途</h1>
          <p className="display-text text-[10px] text-migration-blue-glow font-medium mt-3 uppercase tracking-[0.4em]">Project Re-Wing</p>
        </header>

        {/* Particle Bird Interactive Area with Swipe Navigation */}
        <div className="relative mb-24 flex items-center justify-center">
          <div className="relative aspect-square w-full max-w-[300px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-b from-migration-blue-glow/10 to-transparent rounded-full blur-[80px] opacity-30 animate-pulse-slow"></div>
            
            <motion.div 
              className="relative z-10 cursor-grab active:cursor-grabbing touch-none group"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                if (info.offset.x > 100) {
                  onPrevBird();
                } else if (info.offset.x < -100) {
                  onNextBird();
                }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                // Only trigger nextState if it wasn't a drag
                if (Math.abs((e as any).movementX || 0) < 5) {
                  nextState();
                }
              }}
            >
              <ParticleBird 
                size={280} 
                color="#FFFFFF"
                shapeType={currentState.type}
                className="drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              />
              
              {/* State Label Overlay */}
              <AnimatePresence mode="wait">
                <motion.div 
                  key={stateIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-center w-64 z-20 pointer-events-none"
                >
                  <div className="display-text text-[9px] font-bold text-migration-blue-glow uppercase tracking-[0.4em] mb-1">
                    {currentState.label}
                  </div>
                  <div className="text-[9px] text-white/40 leading-relaxed px-4">
                    {currentState.description}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[8px] text-white/20 font-medium tracking-[0.2em] whitespace-nowrap uppercase opacity-60 pointer-events-none">
                左右滑动切换 · 点击切换形态
              </div>
            </motion.div>
          </div>
        </div>

        <div 
          className="glass-card p-5 rounded-[32px] mb-6 border-white/10 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
          onClick={onShowDetail}
        >
          <div className="flex items-center gap-4">
            <img 
              src={bird.avatar25d} 
              className="w-12 h-12 rounded-2xl border border-white/10 shadow-lg" 
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
              }}
            />
            <div>
              <h2 className="ritual-text text-xl font-bold text-white tracking-tight">{bird.name}</h2>
              <p className="display-text text-[9px] text-white/30 italic mt-0.5 font-medium">{bird.latinName}</p>
            </div>
          </div>
          <div className="bg-migration-blue-glow/10 text-migration-blue-glow px-4 py-1.5 rounded-full text-[9px] font-bold tracking-[0.1em] border border-migration-blue-glow/20">
            活跃中
          </div>
        </div>

        {/* Status & Location */}
        <div 
          className="glass-card p-6 rounded-[32px] mb-6 border-white/10 relative overflow-hidden cursor-pointer hover:bg-white/5 transition-colors"
          onClick={onShowDetail}
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-migration-blue-glow/5 rounded-full blur-3xl -mr-12 -mt-12"></div>
          <div className="flex items-start gap-5 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-migration-blue-glow/10 flex items-center justify-center text-migration-blue-glow flex-shrink-0 border border-migration-blue-glow/20 shadow-lg">
              <Navigation size={24} />
            </div>
            <div className="flex-1">
              <p className="display-text text-[8px] uppercase tracking-[0.2em] text-white/20 font-bold mb-1.5">当前轨迹</p>
              <p className="ritual-text text-base font-medium text-white/90 leading-relaxed">
                "{bird.status}"
              </p>
              <p className="display-text text-xs text-migration-blue-glow mt-2.5 flex items-center gap-2 font-medium tracking-wide">
                <MapIcon size={14} /> {bird.location}
              </p>
            </div>
          </div>
          <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5 backdrop-blur-md">
            <p className="text-xs text-white/40 italic leading-relaxed font-light">
              "我今天在{bird.location}附近发现了一片非常适合休息的区域，这里的风向对我的飞行很有利！"
            </p>
          </div>
        </div>

        {/* Progress Overlay */}
        <div 
          className="glass-card p-6 rounded-[32px] border-white/10 shadow-2xl cursor-pointer hover:bg-white/5 transition-colors"
          onClick={onShowProgress}
        >
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="display-text text-[8px] font-bold text-white/30 uppercase tracking-[0.2em]">迁徙进度</h3>
              <p className="display-text text-2xl font-bold text-white mt-1 tracking-tighter">{bird.progress}% <span className="text-[10px] font-light opacity-20 ml-1 tracking-normal">已完成</span></p>
            </div>
            <div className="text-right">
              <p className="display-text text-[8px] text-white/20 font-bold uppercase tracking-widest">下一站</p>
              <p className="display-text text-xs font-bold text-migration-blue-glow mt-1 tracking-wide">鄱阳湖 · 3 天后抵达</p>
            </div>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${bird.progress}%` }}
              className="h-full bg-gradient-to-r from-migration-blue-accent to-migration-blue-glow relative"
            >
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-white/10 skew-x-[30deg] animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const MapPage = ({ bird, onSelectBird, onSelectNode }: { bird: Bird, onSelectBird: (bird: Bird) => void, onSelectNode: (node: MigrationNode) => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-screen relative overflow-hidden bg-pure-black"
    >
      <GlobeMap adoptedBird={bird} onSelectBird={onSelectBird} onSelectNode={onSelectNode} />
    </motion.div>
  );
};

const ProgressDetailModal = ({ bird, onClose }: { bird: Bird, onClose: () => void }) => {
  const completedNodes = MIGRATION_NODES.slice(0, 3); // Mocking completed nodes
  const [selectedNode, setSelectedNode] = useState<MigrationNode | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-pure-black/80 backdrop-blur-xl"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-md glass-card rounded-[40px] border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        <div className="p-8 border-b border-white/5 flex justify-between items-center">
          <div>
            <h2 className="ritual-text text-2xl font-bold text-white">迁徙历程</h2>
            <p className="display-text text-[9px] text-migration-blue-glow font-bold uppercase tracking-widest mt-1">Journey Timeline</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 overflow-y-auto custom-scrollbar flex-1">
          <div className="space-y-12 relative">
            {/* Timeline Line */}
            <div className="absolute left-4 top-2 bottom-2 w-px bg-white/10"></div>

            {completedNodes.map((node, i) => (
              <motion.div 
                key={node.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-12 cursor-pointer group"
                onClick={() => setSelectedNode(node)}
              >
                <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-migration-blue-glow flex items-center justify-center shadow-[0_0_15px_rgba(44,116,179,0.5)] z-10">
                  <CheckCircle2 size={16} className="text-white" />
                </div>
                
                <div className="glass-card p-5 rounded-3xl border-white/5 group-hover:border-white/20 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="display-text text-sm font-bold text-white">{node.name}</h3>
                    <span className="display-text text-[8px] text-white/30 font-bold uppercase tracking-widest">2024.03.{10 + i * 5}</span>
                  </div>
                  <div className="aspect-video rounded-2xl overflow-hidden mb-4 bg-white/5">
                    <img 
                      src={node.images[0]} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                      }}
                    />
                  </div>
                  <p className="text-[11px] text-white/50 leading-relaxed line-clamp-2">
                    {node.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Current Node */}
            <div className="relative pl-12">
              <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-white/5 border border-white/20 flex items-center justify-center animate-pulse z-10">
                <div className="w-2 h-2 rounded-full bg-migration-blue-glow"></div>
              </div>
              <div className="p-5">
                <h3 className="display-text text-sm font-bold text-white/30 italic">正在前往下一站...</h3>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedNode && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-8 bg-pure-black/90 backdrop-blur-2xl"
          >
            <div className="w-full max-w-sm glass-card rounded-[40px] border-white/10 shadow-2xl overflow-hidden">
              <div className="relative h-64">
                <img 
                  src={selectedNode.images[0]} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pure-black via-transparent to-transparent"></div>
                <button onClick={() => setSelectedNode(null)} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-pure-black/50 backdrop-blur-md flex items-center justify-center text-white">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <h2 className="ritual-text text-2xl font-bold text-white mb-4">{selectedNode.name}</h2>
                <p className="text-sm text-white/70 leading-relaxed font-light mb-6">
                  {selectedNode.description}
                </p>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldAlert size={14} className="text-migration-blue-accent" />
                    <span className="display-text text-[8px] font-bold text-white/40 uppercase tracking-widest">生态提示</span>
                  </div>
                  <p className="text-[11px] text-white/40 italic">{selectedNode.threats}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const MessagesPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-40 pt-10 px-6 min-h-screen bg-pure-black"
    >
      <header className="mb-10">
        <h1 className="ritual-text text-2xl font-bold text-white">迁徙资讯</h1>
        <p className="display-text text-[8px] text-white/20 font-bold uppercase tracking-[0.3em] mt-2">迁徙动态与更新</p>
      </header>

      <div className="space-y-6">
        {MIGRATION_NEWS.map((news) => (
          <motion.div 
            key={news.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-5 rounded-[28px] border-white/10 relative overflow-hidden group hover:bg-white/10 transition-colors"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-migration-blue-glow/5 rounded-full blur-2xl -mr-8 -mt-8"></div>
            <div className="flex justify-between items-start mb-3">
              <span className="display-text text-[7px] font-bold text-migration-blue-glow uppercase tracking-widest bg-migration-blue-glow/10 px-2 py-0.5 rounded-full border border-migration-blue-glow/20">
                {news.source}
              </span>
              <span className="display-text text-[7px] text-white/20 font-bold">{news.date}</span>
            </div>
            <h3 className="ritual-text text-base font-bold text-white mb-2 group-hover:text-migration-blue-glow transition-colors">{news.title}</h3>
            <p className="text-[11px] text-white/40 leading-relaxed font-light">{news.summary}</p>
            <div className="mt-4 flex items-center gap-1.5 text-white/20 group-hover:text-white transition-colors cursor-pointer">
              <span className="display-text text-[7px] font-bold uppercase tracking-widest">阅读全文</span>
              <ChevronRight size={10} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Community Section */}
      <div className="mt-12">
        <h2 className="display-text text-[8px] font-bold text-white/20 uppercase tracking-[0.3em] mb-6">社区动态</h2>
        <div className="grid grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="aspect-square rounded-3xl bg-white/5 border border-white/10 overflow-hidden relative group cursor-pointer">
              <img 
                src={i === 1 ? 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400' : 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400'} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pure-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="display-text text-[7px] font-bold text-white uppercase tracking-widest">用户_{i}42</p>
                <p className="display-text text-[6px] text-white/40 mt-0.5">2小时前 · 湿地保护区</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const EncyclopediaPage = ({ onSelectBird, onAdoptBird }: { onSelectBird: (bird: Bird) => void, onAdoptBird: (bird: Bird) => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-40 pt-10 px-6 min-h-screen bg-pure-black"
    >
      <header className="mb-10">
        <h1 className="ritual-text text-2xl font-bold text-white">飞鸟图鉴</h1>
        <p className="display-text text-[8px] text-white/20 font-bold uppercase tracking-[0.3em] mt-2">星际百科全书</p>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {BIRDS.map((bird) => {
          const isLocked = !bird.collected;
          const isAdopted = bird.isAdopted;
          const isUnlocked = bird.collected && !bird.isAdopted;

          return (
          <motion.div 
            key={bird.id}
            whileHover={{ y: -4 }}
            onClick={() => {
              onSelectBird(bird);
            }}
            className={cn(
              "glass-card p-5 rounded-[32px] border-white/10 relative overflow-hidden group cursor-pointer",
              isLocked && "opacity-80",
              isAdopted && "border-yellow-500/30 bg-yellow-500/5",
              isUnlocked && "border-gray-400/30 bg-gray-400/5"
            )}
          >
            <div className={cn(
              "absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-16 -mt-16 transition-colors",
              isAdopted ? "bg-yellow-500/10 group-hover:bg-yellow-500/20" : 
              isUnlocked ? "bg-gray-400/10 group-hover:bg-gray-400/20" : 
              "bg-white/5 group-hover:bg-white/10"
            )}></div>
            
            {/* Status Badge */}
            <div className="absolute top-6 right-6 z-20">
              {isAdopted ? (
                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-500 text-[7px] font-bold rounded-full border border-yellow-500/30 uppercase tracking-widest">
                  已领养
                </span>
              ) : isUnlocked ? (
                <span className="px-2 py-1 bg-gray-400/20 text-gray-300 text-[7px] font-bold rounded-full border border-gray-400/30 uppercase tracking-widest">
                  已解锁
                </span>
              ) : (
                <span className="px-2 py-1 bg-pure-black/40 text-white/50 text-[7px] font-bold rounded-full border border-white/10 uppercase tracking-widest flex items-center gap-1">
                  <Lock size={8} /> 待解锁
                </span>
              )}
            </div>

            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-[24px] bg-white/[0.02] border border-white/5 flex items-center justify-center relative shadow-inner overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]"></div>
                
                {/* Breathing Realistic Photo Background */}
                <motion.div 
                  className={cn("absolute inset-0 z-0 opacity-40", isLocked && "grayscale")}
                  animate={{ 
                    scale: [1, 1.05, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <img 
                    src={bird.illustration} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                </motion.div>
                
                <ParticleBird size={70} color={isAdopted ? "#EAB308" : isUnlocked ? "#9CA3AF" : "#FFFFFF"} shapeType={bird.shapeType} className="relative z-10" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <img 
                    src={bird.avatar25d} 
                    className={cn("w-6 h-6 rounded-full border border-white/10", isLocked && "grayscale")} 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                  <h3 className="ritual-text text-lg font-bold text-white tracking-tight">
                    {bird.name}
                  </h3>
                </div>
                <p className="display-text text-[8px] text-white/30 italic font-medium mb-4">
                  {bird.latinName}
                </p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-[7px] font-bold uppercase tracking-widest mb-1">
                    <span className="text-white/20">同步进度</span>
                    <span className={isAdopted ? "text-yellow-500" : (isLocked ? "text-white/20" : "text-gray-400")}>{isLocked ? '0' : bird.progress}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${isLocked ? 0 : bird.progress}%` }}
                      className={cn("h-full", isAdopted ? "bg-yellow-500" : "bg-gray-400")}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-5 pt-4 border-t border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-white/20">
                  <MapIcon size={10} />
                  <span className="display-text text-[7px] font-bold uppercase tracking-widest">{bird.location}</span>
                </div>
                {!isLocked && (
                  <>
                    <div className="w-1 h-1 rounded-full bg-white/10"></div>
                    <div className="flex items-center gap-1 text-white/20">
                      <Wind size={10} />
                      <span className="display-text text-[7px] font-bold uppercase tracking-widest">{bird.dailyData.distance}km</span>
                    </div>
                  </>
                )}
              </div>
              
              {isUnlocked ? (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onAdoptBird(bird);
                  }}
                  className="px-4 py-1.5 bg-migration-blue-glow text-pure-black text-[8px] font-bold rounded-full hover:brightness-110 transition-all uppercase tracking-widest"
                >
                  建立连接
                </button>
              ) : !isLocked ? (
                <ChevronRight size={14} className="text-white/10 group-hover:text-white transition-colors" />
              ) : null}
            </div>
          </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
const NodeDetailModal = ({ node, onClose }: { node: MigrationNode, onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-pure-black/95 backdrop-blur-2xl flex items-end"
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: 'spring', damping: 30, stiffness: 150 }}
        className="w-full bg-pure-black rounded-t-[48px] max-h-[94vh] overflow-y-auto p-8 border-t border-white/10 no-scrollbar shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
      >
        <div className="w-10 h-1 bg-white/10 rounded-full mx-auto mb-8"></div>
        
        <div className="flex justify-between items-start mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="ritual-text text-3xl font-bold text-white tracking-tight">{node.name}</h2>
              <span className={cn(
                "px-2 py-0.5 text-[8px] font-bold rounded-full border uppercase tracking-widest flex items-center gap-1 backdrop-blur-md",
                node.type === 'breeding' ? "bg-white/20 border-white/30 text-white" :
                node.type === 'stopover' ? "bg-migration-blue-glow/20 border-migration-blue-glow/30 text-migration-blue-glow" :
                "bg-pure-black/40 border-white/10 text-white/60"
              )}>
                {node.type === 'breeding' ? '繁殖地' : node.type === 'stopover' ? '停歇地' : '越冬地'}
              </span>
            </div>
            <p className="display-text text-[10px] text-white/30 uppercase tracking-[0.2em] font-medium">Migration Landmark</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30 hover:text-white transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-8 mb-10">
          <div className="relative aspect-video w-full rounded-[32px] overflow-hidden bg-white/[0.02] flex items-center justify-center border border-white/5 group">
            <div className="flex h-full w-full">
              {node.images.map((img, idx) => (
                <img 
                  key={idx} 
                  src={img} 
                  className={cn(
                    "h-full object-cover",
                    node.images.length === 1 ? "w-full" : "w-1/2"
                  )}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-pure-black via-transparent to-transparent z-20"></div>
          </div>

          <div>
            <h3 className="ritual-text text-xl font-bold text-white mb-4">环境简介</h3>
            <p className="text-sm text-white/70 leading-relaxed">{node.description}</p>
          </div>

          <div className="bg-red-500/5 border border-red-500/10 p-5 rounded-3xl">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-red-400" />
              <h3 className="ritual-text text-lg font-bold text-red-400">面临威胁</h3>
            </div>
            <p className="text-sm text-red-400/70 leading-relaxed">{node.threats}</p>
          </div>

          <div className="bg-migration-blue-glow/5 border border-migration-blue-glow/10 p-5 rounded-3xl">
            <div className="flex items-center gap-2 mb-3">
              <Wind size={16} className="text-migration-blue-glow" />
              <h3 className="ritual-text text-lg font-bold text-migration-blue-glow">与领养鸟种的关系</h3>
            </div>
            <p className="text-sm text-migration-blue-glow/70 leading-relaxed italic">{node.birdRelationship}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BirdDetailModal = ({ bird, onClose }: { bird: Bird, onClose: () => void }) => {
  const isLocked = !bird.collected;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-pure-black/95 backdrop-blur-2xl flex items-end"
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: 'spring', damping: 30, stiffness: 150 }}
        className="w-full bg-pure-black rounded-t-[48px] max-h-[94vh] overflow-y-auto p-8 border-t border-white/10 no-scrollbar shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
      >
        <div className="w-10 h-1 bg-white/10 rounded-full mx-auto mb-8"></div>
        
        <div className="flex justify-between items-start mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="ritual-text text-3xl font-bold text-white tracking-tight">{bird.name}</h2>
              {isLocked && (
                <span className="px-2 py-0.5 bg-pure-black/60 text-white/50 text-[8px] font-bold rounded-full border border-white/10 uppercase tracking-widest flex items-center gap-1 backdrop-blur-md">
                  <Lock size={10} /> 待解锁
                </span>
              )}
            </div>
            <p className="display-text text-[10px] text-migration-blue-glow italic tracking-[0.2em] font-medium">{bird.latinName}</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30 hover:text-white transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {isLocked ? (
          <div className="flex flex-col items-center justify-center h-64 text-center space-y-4 mb-10">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <Lock size={24} className="text-white/20" />
            </div>
            <div>
              <h3 className="ritual-text text-xl font-bold text-white mb-2">尚未解锁</h3>
              <p className="text-sm text-white/40 leading-relaxed max-w-[200px] mx-auto">
                在地图中探索或通过NFC感应领养，即可解锁该鸟类的详细科普信息与迁徙动态。
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="relative aspect-video w-full rounded-[32px] overflow-hidden bg-white/[0.02] flex items-center justify-center border border-white/5 group">
              {/* Breathing Realistic Photo Background */}
              <motion.div 
                className="absolute inset-0 z-0 opacity-20 grayscale"
                animate={{ 
                  scale: [1, 1.03, 1],
                  opacity: [0.1, 0.3, 0.1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <img 
                  src={bird.illustration} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                  }}
                />
              </motion.div>
              
              <ParticleBird size={240} color="#FFFFFF" shapeType={bird.shapeType} className="z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-pure-black via-transparent to-transparent z-20"></div>
            </div>

            <div className="space-y-8">
              <section>
                <h4 className="display-text text-[8px] font-bold text-migration-blue-glow uppercase tracking-[0.3em] mb-4">物种档案</h4>
                <p className="text-sm text-white/60 leading-relaxed font-light italic">
                  "{bird.description}"
                </p>
              </section>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.02] p-5 rounded-[24px] border border-white/5">
                  <p className="display-text text-[7px] font-bold text-white/20 uppercase tracking-[0.2em] mb-2">迁徙路线</p>
                  <p className="text-xs font-medium text-white leading-snug">{bird.migrationRoute}</p>
                </div>
                <div className="bg-white/[0.02] p-5 rounded-[24px] border border-white/5">
                  <p className="display-text text-[7px] font-bold text-white/20 uppercase tracking-[0.2em] mb-2">保护等级</p>
                  <p className="text-xs font-bold text-migration-blue-glow uppercase tracking-widest">{bird.conservationStatus}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {!isLocked && (
          <section className="pb-10">
            <h4 className="display-text text-[8px] font-bold text-white/20 uppercase tracking-[0.3em] mb-6 text-center">趣味百科</h4>
            <div className="grid grid-cols-1 gap-4">
              {bird.funFacts.map((fact, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 text-sm text-white/50 bg-white/[0.01] p-5 rounded-[24px] border border-white/5 group hover:bg-white/[0.03] transition-all duration-500"
                >
                  <span className="display-text text-xs font-bold text-migration-blue-glow opacity-20 mt-0.5">0{i+1}</span>
                  <span className="font-light leading-relaxed">{fact}</span>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        <div className="flex justify-center pb-8">
          <button 
            onClick={onClose}
            className="ritual-text px-10 py-4 rounded-full bg-white text-pure-black font-bold text-base hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            返回旅程
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [adoptedBird, setAdoptedBird] = useState<Bird | null>(BIRDS.find(b => b.isAdopted) || BIRDS[0]);
  const [adoptedBirds, setAdoptedBirds] = useState<Bird[]>(BIRDS.filter(b => b.isAdopted));
  const [currentAdoptedIndex, setCurrentAdoptedIndex] = useState(0);
  const [showNFC, setShowNFC] = useState<Bird | null>(null);
  const [selectedEncyclopediaBird, setSelectedEncyclopediaBird] = useState<Bird | null>(null);
  const [selectedMapNode, setSelectedMapNode] = useState<MigrationNode | null>(null);
  const [showHomeDetail, setShowHomeDetail] = useState(false);
  const [showProgressDetail, setShowProgressDetail] = useState(false);

  useEffect(() => {
    const adopted = BIRDS.filter(b => b.isAdopted);
    setAdoptedBirds(adopted);
    if (adopted.length > 0) {
      const initialIndex = adopted.findIndex(b => b.id === adoptedBird?.id);
      setCurrentAdoptedIndex(initialIndex >= 0 ? initialIndex : 0);
    }
  }, []);

  const handleNextBird = () => {
    if (adoptedBirds.length <= 1) return;
    const nextIndex = (currentAdoptedIndex + 1) % adoptedBirds.length;
    setCurrentAdoptedIndex(nextIndex);
    setAdoptedBird(adoptedBirds[nextIndex]);
  };

  const handlePrevBird = () => {
    if (adoptedBirds.length <= 1) return;
    const prevIndex = (currentAdoptedIndex - 1 + adoptedBirds.length) % adoptedBirds.length;
    setCurrentAdoptedIndex(prevIndex);
    setAdoptedBird(adoptedBirds[prevIndex]);
  };

  return (
    <div className="min-h-screen bg-pure-black text-white overflow-x-hidden selection:bg-migration-blue-glow selection:text-white">
      <AnimatePresence>
        {!isAuthenticated && (
          <Onboarding onComplete={() => setIsAuthenticated(true)} />
        )}
      </AnimatePresence>

      <main className={cn(
        "max-w-md mx-auto min-h-screen relative shadow-[0_0_100px_rgba(0,0,0,1)] bg-pure-black border-x border-white/5",
        !isAuthenticated && "hidden"
      )}>
        <AnimatePresence mode="wait">
          {activeTab === 'home' && adoptedBird && (
            <motion.div key={adoptedBird.id}>
              <HomePage 
                bird={adoptedBird} 
                onLongPress={() => setShowNFC(adoptedBird)} 
                onShowProgress={() => setShowProgressDetail(true)}
                onShowDetail={() => setShowHomeDetail(true)}
                onNextBird={handleNextBird}
                onPrevBird={handlePrevBird}
                hasMultipleBirds={adoptedBirds.length > 1}
              />
            </motion.div>
          )}
          {activeTab === 'map' && adoptedBird && (
            <motion.div key="map">
              <MapPage bird={adoptedBird} onSelectBird={setSelectedEncyclopediaBird} onSelectNode={setSelectedMapNode} />
            </motion.div>
          )}
          {activeTab === 'encyclopedia' && (
            <motion.div key="encyclopedia">
              <EncyclopediaPage 
                onSelectBird={setSelectedEncyclopediaBird} 
                onAdoptBird={setShowNFC}
              />
            </motion.div>
          )}
          {activeTab === 'messages' && (
            <MessagesPage />
          )}
          {activeTab === 'profile' && (() => {
            const collectedCount = BIRDS.filter(b => b.collected).length;
            const adoptedCount = BIRDS.filter(b => b.isAdopted).length;
            let userLevel = '游客';
            let LevelIcon = User;
            let iconColor = "text-white/20";
            
            if (collectedCount >= 9) {
              userLevel = '最强鸟类王者';
              LevelIcon = Trophy;
              iconColor = "text-yellow-400";
            } else if (collectedCount >= 6) {
              userLevel = '鸟类大师';
              LevelIcon = ShieldCheck;
              iconColor = "text-purple-400";
            } else if (collectedCount >= 4) {
              userLevel = '初级学者';
              LevelIcon = BookOpen;
              iconColor = "text-migration-blue-glow";
            } else if (collectedCount >= 2) {
              userLevel = '初级研究员';
              LevelIcon = Scan;
              iconColor = "text-green-400";
            }

            return (
            <motion.div 
              key="profile" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="pb-40 pt-10 px-6 min-h-screen bg-pure-black"
            >
              <header className="mb-10">
                <h1 className="ritual-text text-2xl font-bold text-white">个人中心</h1>
                <p className="display-text text-[8px] text-white/20 font-bold uppercase tracking-[0.3em] mt-2">旅人档案</p>
              </header>

              <div className="glass-card p-8 rounded-[40px] text-center border-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                <div className="w-20 h-20 rounded-full bg-white/5 mx-auto mb-6 flex items-center justify-center border border-white/10 relative">
                  <LevelIcon size={32} className={iconColor} />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-migration-blue-glow flex items-center justify-center border-2 border-pure-black">
                    <CheckCircle2 size={12} className="text-white" />
                  </div>
                </div>
                <h2 className="ritual-text text-xl font-bold text-white">{userLevel}</h2>
                <p className="display-text text-[8px] text-white/20 mt-2 tracking-[0.2em] uppercase">ID: REWING_9921</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: '已领养', value: adoptedCount.toString(), unit: '只' },
                  { label: '已收集', value: collectedCount.toString(), unit: '种' },
                  { label: '飞行距离', value: '12.4k', unit: '公里' },
                  { label: '探索节点', value: '12', unit: '个' }
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-5 rounded-[28px] border-white/5">
                    <p className="display-text text-[7px] font-bold text-white/20 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="display-text text-lg font-bold text-white">{stat.value} <span className="text-[8px] font-light opacity-30 ml-0.5">{stat.unit}</span></p>
                  </div>
                ))}
              </div>
            </motion.div>
            );
          })()}
        </AnimatePresence>

        {/* Modals */}
        <AnimatePresence>
          {showHomeDetail && adoptedBird && (
            <BirdDetailModal bird={adoptedBird} onClose={() => setShowHomeDetail(false)} />
          )}
          {selectedEncyclopediaBird && (
            <BirdDetailModal bird={selectedEncyclopediaBird} onClose={() => setSelectedEncyclopediaBird(null)} />
          )}
          {selectedMapNode && (
            <NodeDetailModal node={selectedMapNode} onClose={() => setSelectedMapNode(null)} />
          )}
          {showNFC && (
            <NFCAdoptionFlow 
              bird={showNFC} 
              onComplete={() => {
                // In a real app, we'd update the bird's isAdopted status in the BIRDS array
                // For this demo, we'll just set it as the adopted bird
                setAdoptedBird(showNFC);
                setShowNFC(null);
                setActiveTab('home');
              }} 
              onCancel={() => setShowNFC(null)} 
              onShowProgress={() => setShowProgressDetail(true)}
            />
          )}
          {showProgressDetail && adoptedBird && (
            <ProgressDetailModal bird={adoptedBird} onClose={() => setShowProgressDetail(false)} />
          )}
        </AnimatePresence>

        <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
      </main>
    </div>
  );
}
