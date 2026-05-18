import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Check, 
  BrainCircuit, 
  RefreshCw, 
  ArrowLeft, 
  ArrowRight, 
  XCircle, 
  Copy, 
  Clock, 
  FileText, 
  Zap,
  Maximize,
  Plus,
  Minus,
  Download,
  Move
} from 'lucide-react';

export function KnowledgeOverview({ onBack }: { onBack: () => void }) {
  return (
    <motion.div key="ko" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-[#080808] overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full p-16">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 mb-8 text-zinc-400">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-3xl font-bold text-white mb-6">系统动力学：知识概览</h2>
        <div className="max-w-none text-zinc-300 space-y-4">
          <p className="leading-relaxed">系统动力学是一门分析组织内如何产生变化以及为何产生变化的学科。它通过引入反馈环（Feedback Loops）、延迟（Delays）等概念来理解复杂系统的运行机制。</p>
          <ul className="list-disc pl-5 mt-4 space-y-3 marker:text-indigo-500">
            <li><strong className="text-white font-medium">正反馈：</strong> 增强初始变化，导致指数增长或崩溃。</li>
            <li><strong className="text-white font-medium">负反馈：</strong> 抵消初始变化，促使系统趋于稳定。</li>
            <li><strong className="text-white font-medium">系统边界：</strong> 确定模型中包含哪些变量。</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export function Flashcards({ onBack }: { onBack: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  
  const deck = [
    { front: "什么是“延迟 (Delay)”？", back: "系统状态变化与因果闭环反馈发生作用之间的时间差。它是导致系统震荡或不稳定的关键因素。" },
    { front: "正反馈 (Positive Feedback) 的特征？", back: "增强初始变化，导致系统呈现指数级增长或急剧衰退崩溃。" },
    { front: "存量 (Stock) 与 流量 (Flow) 的关系？", back: "存量是随时间累积的系统状态（如浴缸里的水），流量是改变存量的速率（如进水/出水）。" },
    { front: "什么是“系统边界”？", back: "为了解决特定问题，决定哪些变量内生（模型内相互影响）、哪些外生（作为假设）的界限。" }
  ];

  const handleNext = () => {
    if (currentIndex < deck.length - 1) {
      setFlipped(false);
      setTimeout(() => setCurrentIndex(c => c + 1), 150);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setFlipped(false);
      setTimeout(() => setCurrentIndex(c => c - 1), 150);
    }
  };

  return (
    <motion.div key="fc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-[#080808]">
      <div className="max-w-4xl mx-auto w-full p-8 md:p-16 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-12">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 text-zinc-400">
            <ChevronLeft size={20} />
          </button>
          <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <BrainCircuit size={16} /> 概念闪卡
          </div>
          <div className="w-10" />
        </div>

        <div className="flex justify-between items-end mb-6 px-2">
          <h2 className="text-2xl font-bold text-white">学习套牌</h2>
          <span className="text-zinc-500 font-medium">{currentIndex + 1} / {deck.length}</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/[0.05] rounded-full mb-12 overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-300" 
            style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }} 
          />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-4 w-full">
          <div 
            onClick={() => setFlipped(!flipped)}
            className="w-full max-w-2xl aspect-[16/10] rounded-3xl bg-[#111] border border-white/10 cursor-pointer p-8 md:p-12 text-center transition-all hover:bg-[#161616] hover:border-indigo-500/30 group relative shadow-2xl"
          >
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <RefreshCw size={18} className="text-zinc-500" />
            </div>
            <div className="h-full flex items-center justify-center">
              <AnimatePresence mode="wait">
                {!flipped ? (
                  <motion.div key="front" initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -90 }} className="text-2xl md:text-3xl text-white font-medium px-4">
                    {deck[currentIndex].front}
                  </motion.div>
                ) : (
                  <motion.div key="back" initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -90 }} className="text-xl md:text-2xl text-indigo-300 font-medium px-4 leading-relaxed">
                    {deck[currentIndex].back}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-12 w-full max-w-2xl justify-between px-4">
            <button 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-6 py-3 rounded-xl bg-white/[0.03] text-white hover:bg-white/[0.08] disabled:opacity-30 flex items-center gap-2 font-medium transition-all"
            >
              <ArrowLeft size={18} /> 上一张
            </button>
            <button 
              onClick={() => setFlipped(!flipped)}
              className="px-8 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 font-bold transition-all"
            >
              翻转
            </button>
            <button 
              onClick={handleNext}
              disabled={currentIndex === deck.length - 1}
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-30 disabled:bg-white/[0.03] disabled:text-zinc-500 flex items-center gap-2 font-medium transition-all shadow-lg shadow-indigo-600/20"
            >
              下一张 <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Formulas({ onBack }: { onBack: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const formulas = [
    {
      id: "f1",
      name: "指数增长模型",
      desc: "描述系统中纯正反馈主导时的行为。",
      equation: "S(t) = S(0) * e^{rt}",
      tags: ["正反馈", "连续时间"]
    },
    {
      id: "f2",
      name: "流的积分公式",
      desc: "状态变量（存量）随时间的累积过程。",
      equation: "Level(t) = Level(t-dt) + \\int (Inflow - Outflow) dt",
      tags: ["存量与流量", "积分"]
    }
  ];

  return (
    <motion.div key="fm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-[#080808] overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full p-8 md:p-16">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 mb-8 text-zinc-400">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-3xl font-bold text-white mb-2">提取的公式</h2>
        <p className="text-zinc-500 mb-12">从您的资料中发现 2 个关键数学模型。点击可复制方程式。</p>
        
        <div className="space-y-6">
          {formulas.map((f) => (
            <div key={f.id} className="p-8 bg-[#111] border border-white/5 rounded-[2rem] hover:border-white/10 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-purple-500 opacity-50" />
              
              <div className="flex justify-between items-start mb-6 pl-4">
                <div>
                  <h3 className="text-xl text-white font-medium mb-2">{f.name}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
                </div>
                <button 
                  onClick={() => handleCopy(f.equation, f.id)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.03] text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                >
                  {copied === f.id ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>

              <div className="pl-4">
                <div className="py-6 px-8 bg-[#0a0a0a] rounded-2xl border border-white/[0.03] flex items-center justify-center mb-6">
                  <p className="text-indigo-300 font-mono text-2xl md:text-3xl tracking-wider select-all">{f.equation}</p>
                </div>
                
                <div className="flex gap-2">
                  {f.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white/[0.03] rounded-lg text-xs text-zinc-500 uppercase tracking-wider font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Quiz({ onBack }: { onBack: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  
  const options = ["负反馈主导", "正反馈主导", "外部环境突变", "数据测量误差"];
  const correctAnswer = 1;

  const handleSubmit = () => {
    if (selected !== null) {
      setSubmitted(true);
    }
  };

  return (
    <motion.div key="qz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-[#080808] overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full p-8 md:p-16">
        <div className="flex items-center justify-between mb-12">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 text-zinc-400">
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map(step => (
              <div key={step} className={`w-12 h-1.5 rounded-full ${step === 1 ? 'bg-indigo-500' : 'bg-white/10'}`} />
            ))}
          </div>
          <div className="w-10" />
        </div>

        <h2 className="text-3xl font-bold text-white mb-4">快速测验</h2>
        <p className="text-zinc-500 font-medium mb-12">问题 1 / 5</p>
        
        <div className="bg-[#111] p-8 md:p-12 rounded-[2rem] border border-white/5 mb-8 shadow-2xl">
          <h3 className="text-xl md:text-2xl text-white font-medium mb-10 leading-relaxed">导致系统出现“指数级爆发式增长”的根本原因是什么？</h3>
          <div className="space-y-4">
            {options.map((opt, i) => {
              let btnClass = 'bg-white/[0.03] border-transparent text-zinc-300 hover:bg-white/[0.08]';
              let Icon = null;
              
              if (submitted) {
                if (i === correctAnswer) {
                  btnClass = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300';
                  Icon = <Check size={20} className="text-emerald-400" />;
                } else if (selected === i) {
                  btnClass = 'bg-rose-500/20 border-rose-500/50 text-rose-300';
                  Icon = <XCircle size={20} className="text-rose-400" />;
                } else {
                  btnClass = 'bg-white/[0.02] border-transparent text-zinc-600 opacity-50';
                }
              } else if (selected === i) {
                btnClass = 'bg-indigo-600/20 border-indigo-500/50 text-indigo-100';
                Icon = <div className="w-5 h-5 rounded-full border-4 border-indigo-500" />;
              } else {
                Icon = <div className="w-5 h-5 rounded-full border-2 border-zinc-600" />;
              }

              return (
                <button
                  key={i}
                  onClick={() => !submitted && setSelected(i)}
                  disabled={submitted}
                  className={`w-full text-left p-6 rounded-2xl border transition-all flex items-center justify-between group ${btnClass}`}
                >
                  <span className="text-lg">{opt}</span>
                  {Icon}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex justify-end">
          {!submitted ? (
            <button 
              onClick={handleSubmit}
              disabled={selected === null}
              className="px-10 py-4 bg-indigo-600 text-white font-bold rounded-2xl disabled:opacity-30 disabled:bg-white/5 transition-all shadow-lg hover:bg-indigo-500 active:scale-95 text-lg"
            >
              提交答案
            </button>
          ) : (
            <button className="px-10 py-4 bg-white text-black font-bold rounded-2xl hover:bg-zinc-200 transition-all flex items-center gap-3 active:scale-95 text-lg">
              下一题 <ArrowRight size={20} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function MockExam({ onBack }: { onBack: () => void }) {
  const [timeLeft, setTimeLeft] = useState(120 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div key="me" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-[#080808] overflow-y-auto">
      <div className="sticky top-0 z-50 bg-[#080808]/80 backdrop-blur-xl border-b border-white/5 px-8 md:px-16 py-4 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 text-zinc-400">
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-3 bg-rose-500/10 text-rose-400 px-5 py-2.5 rounded-full font-mono font-bold text-lg border border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.1)]">
          <Clock size={18} /> {formatTime(timeLeft)}
        </div>
        <div className="w-10" />
      </div>

      <div className="max-w-4xl mx-auto w-full p-8 md:p-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">模拟考试：系统动力学基础</h2>
          <div className="flex items-center gap-4 text-sm font-medium text-zinc-500 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><FileText size={14} /> 满分：100分</span>
            <span>·</span>
            <span className="flex items-center gap-1.5"><Zap size={14} /> 难度：中等</span>
          </div>
        </div>
        
        <div className="space-y-12">
          <div className="bg-[#111] p-8 md:p-10 rounded-[2rem] border border-white/5 relative group focus-within:border-indigo-500/30 transition-colors shadow-xl">
            <div className="absolute top-0 left-8 px-4 py-1 -translate-y-1/2 bg-[#1a1a1a] border border-white/10 rounded-full text-xs font-bold text-zinc-400 uppercase tracking-wider">
              20 分
            </div>
            <h3 className="text-lg md:text-xl text-white font-medium mb-6 leading-relaxed">
              <span className="text-indigo-400 mr-2">1.</span>
              简述系统动力学中的“系统边界设定”对建模结果可能产生的影响。如果边界过窄会怎样？
            </h3>
            <textarea 
              className="w-full bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 text-zinc-200 h-40 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none shadow-inner text-lg leading-relaxed placeholder:text-zinc-700"
              placeholder="在此输入您的详细解答..."
            />
          </div>

          <div className="bg-[#111] p-8 md:p-10 rounded-[2rem] border border-white/5 relative group focus-within:border-indigo-500/30 transition-colors shadow-xl">
             <div className="absolute top-0 left-8 px-4 py-1 -translate-y-1/2 bg-[#1a1a1a] border border-white/10 rounded-full text-xs font-bold text-zinc-400 uppercase tracking-wider">
              30 分
            </div>
            <h3 className="text-lg md:text-xl text-white font-medium mb-6 leading-relaxed">
              <span className="text-indigo-400 mr-2">2.</span>
              给定一个典型的“人口-资源”生态模型，请解释过冲 (Overshoot) 现象的成因，并画出（或描述）其典型的行为曲线图。
            </h3>
            <textarea 
              className="w-full bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 text-zinc-200 h-56 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none shadow-inner text-lg leading-relaxed placeholder:text-zinc-700"
              placeholder="在此输入您的详细解答..."
            />
          </div>
        </div>

        <div className="mt-16 flex justify-end border-t border-white/5 pt-8">
           <button className="px-10 py-4 bg-white text-black font-bold rounded-2xl hover:bg-zinc-200 transition-all shadow-xl active:scale-95 text-lg flex items-center gap-3">
              <Check size={20} /> 交卷并获取 AI 评分
           </button>
        </div>
      </div>
    </motion.div>
  );
}

export function MistakeBook({ onBack }: { onBack: () => void }) {
  const mistakes = [
    {
      id: "m1",
      question: "导致系统出现“指数级爆发式增长”的根本原因是什么？",
      userAnswer: "外部环境突变",
      correctAnswer: "正反馈主导",
      explanation: "正反馈环会自我增强初始变化。人口增长产生更多人口，更多人口加速增长，从而形成爆发式指数曲线。外部环境突变虽然能触发变化，但无法长期维持自发的指数级增长。",
      date: "2024-05-18",
      tags: ["系统行为", "反馈环"]
    },
    {
      id: "m2",
      question: "在存量流量图 (Stock and Flow Diagram) 中，积分方程代表什么？",
      userAnswer: "表示流量的即时变化",
      correctAnswer: "状态变量（存量）随时间的累积过程",
      explanation: "存量（如特定时刻银行账户余额）是流量（如存取款速率）随时间积分的结果。它具有记忆性，反映了过去所有的活动累积。",
      date: "2024-05-17",
      tags: ["存量与流量", "数学基础"]
    }
  ];

  return (
    <motion.div key="mb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-[#080808] overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full p-8 md:p-16">
        <div className="flex items-center justify-between mb-12">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 text-zinc-400 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            AI 智能错题集
          </div>
          <div className="w-10"></div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <p className="text-zinc-400 font-medium leading-relaxed">
            AI 自动记录您在测验和模拟考试中的错题，并提供深度归因解析。
          </p>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-rose-500/10 text-rose-400 rounded-full text-xs font-bold uppercase tracking-wider">
              积累 {mistakes.length} 题
            </span>
          </div>
        </div>
        
        <div className="space-y-8">
          {mistakes.map((item) => (
            <div key={item.id} className="bg-[#111] p-8 md:p-10 rounded-[2rem] border border-white/5 shadow-xl relative overflow-hidden group hover:border-white/10 transition-all">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500/50" />
              <div className="flex justify-between items-start mb-6 pl-4">
                <span className="text-xs text-zinc-500 font-medium flex items-center gap-2">
                  <Clock size={14} /> {item.date}
                </span>
                <div className="flex gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-white/[0.03] text-zinc-400 rounded text-[10px] font-bold tracking-wider uppercase border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="pl-4">
                <h3 className="text-lg md:text-xl text-white font-medium mb-8 leading-relaxed">
                  {item.question}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-rose-500/10">
                    <p className="text-xs text-rose-400/80 font-bold uppercase tracking-wider mb-2">你的答案</p>
                    <p className="text-zinc-300 font-medium flex items-start gap-2">
                      <XCircle size={18} className="text-rose-400 shrink-0 mt-0.5" /> 
                      {item.userAnswer}
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-emerald-500/10">
                     <p className="text-xs text-emerald-400/80 font-bold uppercase tracking-wider mb-2">正确答案</p>
                    <p className="text-zinc-300 font-medium flex items-start gap-2">
                      <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" /> 
                      {item.correctAnswer}
                    </p>
                  </div>
                </div>
                
                <div className="p-6 bg-[#0a0a0a] rounded-2xl border border-indigo-500/10 mt-6">
                  <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                    <BrainCircuit size={16} /> AI 深度解析
                  </p>
                  <p className="text-sm md:text-base text-zinc-300 leading-relaxed text-justify">
                    {item.explanation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function MindMap({ onBack }: { onBack: () => void }) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['root']));
  const containerRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<{ id: string; d: string }[]>([]);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartInfo = useRef({ x: 0, y: 0, offsetX: 0, offsetY: 0 });

  const data = {
    id: "root",
    title: "系统动力学核心概念",
    isRoot: true,
    children: [
      {
        id: "c1",
        title: "系统与边界",
        children: [
          { id: "c1-1", title: "内生变量 (Endogenous)" },
          { id: "c1-2", title: "外生变量 (Exogenous)" },
          { id: "c1-3", title: "排除变量 (Excluded)" }
        ]
      },
      {
        id: "c2",
        title: "因果回路 (Causal Loops)",
        children: [
          { id: "c2-1", title: "增强环 (正反馈)" },
          { id: "c2-2", title: "调节环 (负反馈)" },
          { id: "c2-3", title: "时间延迟 (Delay)" }
        ]
      },
      {
        id: "c3",
        title: "存量与流量 (Stock & Flow)",
        children: [
          { id: "c3-1", title: "存量 (状态 / 积累)" },
          { id: "c3-2", title: "流量 (速率 / 变化)" }
        ]
      },
      { 
        id: "c4", 
        title: "基本系统行为",
        children: [
          { id: "s1", title: "指数增长 (纯正反馈)" },
          { id: "s2", title: "寻的行为 (纯负反馈)" },
          { id: "s3", title: "S型增长 (成长上限)" },
          { id: "s4", title: "震荡 (负反馈 + 延迟)" }
        ]
      }
    ]
  };

  const toggleExpand = (id: string) => {
    const next = new Set(expandedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedIds(next);
  };

  const updateLines = () => {
    const container = document.getElementById('mindmap-container');
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const newLines: Array<{ id: string; d: string }> = [];

    const traverse = (node: any) => {
      if (expandedIds.has(node.id) && node.children) {
         const parentEl = document.getElementById(`node-${node.id}`);
         
         if (parentEl) {
           const pRect = parentEl.getBoundingClientRect();
           const startX = (pRect.right - cRect.left) / zoom;
           const startY = (pRect.top + pRect.height / 2 - cRect.top) / zoom;

           node.children.forEach((child: any) => {
             const childEl = document.getElementById(`node-${child.id}`);
             if (childEl) {
               const childRect = childEl.getBoundingClientRect();
               const endX = (childRect.left - cRect.left) / zoom;
               const endY = (childRect.top + childRect.height / 2 - cRect.top) / zoom;

               const controlPointOffsetX = Math.max(30, (endX - startX) / 2.5);
               const d = `M ${startX} ${startY} C ${startX + controlPointOffsetX} ${startY}, ${endX - controlPointOffsetX} ${endY}, ${endX} ${endY}`;
               newLines.push({ id: `${node.id}-${child.id}`, d });
             }
             traverse(child);
           });
         }
      }
    };

    traverse(data);
    setLines(newLines);
  };

  useEffect(() => {
    const tick = () => {
      updateLines();
      requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [expandedIds, zoom]); // Re-bind when deps change, though running every frame

  // Handlers for pan/zoom
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartInfo.current = { x: e.clientX, y: e.clientY, offsetX: offset.x, offsetY: offset.y };
  };
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: dragStartInfo.current.offsetX + (e.clientX - dragStartInfo.current.x),
      y: dragStartInfo.current.offsetY + (e.clientY - dragStartInfo.current.y)
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
       e.preventDefault();
       setZoom(z => Math.max(0.2, Math.min(3, z - e.deltaY * 0.005)));
    } else {
       setOffset(prev => ({ x: prev.x - e.deltaX, y: prev.y - e.deltaY }));
    }
  };

  const allIds = ["root", "c1", "c2", "c3", "c4"];
  const isAllExpanded = expandedIds.size > 1;

  const toggleExpandAll = () => {
    if (isAllExpanded) {
      setExpandedIds(new Set(["root"]));
    } else {
      setExpandedIds(new Set(allIds));
    }
  };

  const TreeNode = ({ node }: { node: any }) => {
    const isExpanded = expandedIds.has(node.id);
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div className="flex items-center gap-[60px] relative">
         <div className="relative flex items-center">
            <div 
              id={`node-${node.id}`} 
              className={`px-5 py-3 rounded-xl font-medium shadow-xl whitespace-nowrap z-10 transition-colors cursor-default ${
                node.isRoot 
                  ? 'bg-indigo-600/90 border border-indigo-500/50 text-white text-lg shadow-[0_0_30px_rgba(79,70,229,0.3)]' 
                  : hasChildren
                    ? 'bg-[#2a2b36] border border-white/10 text-indigo-100 hover:bg-[#323340] hover:border-indigo-500/30'
                    : 'bg-[#181920] border border-white/5 text-zinc-300 hover:text-white'
              }`}
            >
               {node.title}
            </div>
            {hasChildren && (
              <button 
                onClick={(e) => { e.stopPropagation(); toggleExpand(node.id); }}
                className={`absolute right-[-28px] w-[22px] h-[22px] rounded-full border flex items-center justify-center text-[12px] font-bold transition-all z-20 cursor-pointer shadow-md
                  ${isExpanded 
                    ? 'bg-[#2a2b36] border-indigo-500/30 text-indigo-400 hover:bg-indigo-500 hover:text-white hover:border-indigo-500' 
                    : 'bg-indigo-600 border-indigo-500 text-white hover:bg-indigo-500 shadow-[0_0_10px_rgba(79,70,229,0.5)]'
                  }
                `}
              >
                {isExpanded ? '-' : '+'}
              </button>
            )}
         </div>
         
         <AnimatePresence>
            {hasChildren && isExpanded && (
               <motion.div 
                 initial={{ opacity: 0, width: 0, overflow: 'hidden' }}
                 animate={{ opacity: 1, width: 'auto', overflow: 'visible' }}
                 exit={{ opacity: 0, width: 0, overflow: 'hidden' }}
                 transition={{ duration: 0.3, ease: 'easeInOut' }}
                 className="flex flex-col gap-4 py-2 relative"
               >
                 {node.children.map((c: any) => <TreeNode key={c.id} node={c} />)}
               </motion.div>
            )}
         </AnimatePresence>
      </div>
    );
  };

  return (
    <motion.div key="mindmap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-[#111216] overflow-hidden select-none">
      {/* Header */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-4 pointer-events-none">
        <button onClick={(e) => { e.stopPropagation(); onBack(); }} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-all pointer-events-auto">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-white mb-1">系统动力学导图</h2>
          <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider">从 24 个来源生成</p>
        </div>
      </div>

      <div className="absolute top-6 right-6 z-50 pointer-events-auto">
         <button onClick={toggleExpandAll} className="px-4 py-2 border border-white/10 hover:bg-white/5 rounded-xl text-zinc-300 font-bold transition-all text-sm flex items-center gap-2 bg-[#181920]">
           <Maximize size={16} /> {isAllExpanded ? "收起全部" : "展开全部"}
         </button>
      </div>

      {/* Floating Toolbar */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 pointer-events-auto">
         <div className="bg-[#181920] rounded-full p-2 border border-white/5 shadow-2xl flex flex-col gap-2">
            <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-all" onClick={() => { setOffset({x:0, y:0}); setZoom(1); }}>
              <Move size={18} />
            </button>
            <div className="w-full h-px bg-white/5 my-1" />
            <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-all" onClick={() => setZoom(z => z + 0.1)}>
              <Plus size={18} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-all" onClick={() => setZoom(z => z - 0.1)}>
              <Minus size={18} />
            </button>
            <div className="w-full h-px bg-white/5 my-1" />
            <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-all">
              <Download size={18} />
            </button>
         </div>
      </div>

      {/* Canvas */}
      <div 
        ref={containerRef}
        className="flex-1 w-full relative overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div 
          id="mindmap-container"
          className="absolute w-[4000px] h-[4000px] origin-center"
          style={{ 
             left: '50%', top: '50%',
             transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) scale(${zoom})`
          }}
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {lines.map((line) => (
              <path 
                key={line.id} 
                d={line.d} 
                fill="none" 
                stroke="#4f46e5" 
                strokeWidth="2" 
                opacity="0.4" 
                strokeLinecap="round" 
              />
            ))}
          </svg>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="pointer-events-auto -translate-x-[200px]">
               <TreeNode node={data} />
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
