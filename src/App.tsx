import React, { useState, useRef, useEffect } from "react";
import {
  Plus,
  Settings,
  Search,
  FileText,
  MessageSquare,
  ChevronRight,
  BookOpen,
  Filter,
  MoreVertical,
  Trash2,
  Pencil,
  Zap,
  GraduationCap,
  Layout,
  PanelLeft,
  PanelRight,
  Calculator,
  Brain,
  BrainCircuit,
  CheckCircle,
  FileCheck,
  AlertTriangle,
  ChevronLeft,
  Send,
  Video,
  FileCode,
  Globe,
  ImageIcon,
  Link2,
  Type,
  Cloud,
  FileUp,
  X,
  Workflow,
  BarChart3,
  MoreHorizontal,
  SlidersHorizontal,
  ThumbsUp,
  ThumbsDown,
  Pin,
  Play,
  Square,
  Circle,
  ChevronDown,
  Check,
  ArrowRight,
  Paperclip,
  Sparkles,
  Image as ImageIconBase,
  Upload,
  AlignLeft,
  Sigma,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { KnowledgeOverview, Flashcards, Formulas, Quiz, MockExam, MistakeBook, MindMap } from "./StudioViews";

// --- Types ---
interface Notebook {
  id: string;
  title: string;
}

// --- Mock Data ---
const MOCK_NOTEBOOKS: Notebook[] = [{ id: "1", title: "系统动力学期末复习" }];

export default function App() {
  const [view, setView] = useState<
    | "hall"
    | "notebook"
    | "feynman"
    | "knowledge_overview"
    | "flashcards"
    | "formulas"
    | "quiz"
    | "mock_exam"
    | "mistakes"
    | "mindmap"
  >("hall");
  const [previewSource, setPreviewSource] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"chat" | "studio">("studio");
  const [studioMode, setStudioMode] = useState<"speed" | "deep">("speed");
  const [sourceSearchQuery, setSourceSearchQuery] = useState("");
  const [searchProvider, setSearchProvider] = useState<"Web" | "Fast Research">(
    "Web",
  );
  const [hallSearchQuery, setHallSearchQuery] = useState("");
  const [activeNotebookId, setActiveNotebookId] = useState("1");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSearchingSource, setIsSearchingSource] = useState(false);
  const [isSourcePanelCollapsed, setIsSourcePanelCollapsed] = useState(false);
  const [isStudioPanelCollapsed, setIsStudioPanelCollapsed] = useState(false);
  const [sourceWidth, setSourceWidth] = useState(320);
  const [studioWidth, setStudioWidth] = useState(360);
  const [isResizingSource, setIsResizingSource] = useState(false);
  const [isResizingStudio, setIsResizingStudio] = useState(false);

  const startResizingSource = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizingSource(true);
  };

  const startResizingStudio = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizingStudio(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizingSource) {
        setSourceWidth(Math.max(150, Math.min(500, e.clientX)));
      }
      if (isResizingStudio) {
        setStudioWidth(
          Math.max(200, Math.min(600, window.innerWidth - e.clientX)),
        );
      }
    };

    const handleMouseUp = () => {
      setIsResizingSource(false);
      setIsResizingStudio(false);
    };

    if (isResizingSource || isResizingStudio) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "col-resize";
    } else {
      document.body.style.cursor = "default";
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizingSource, isResizingStudio]);

  const handleSourceSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!sourceSearchQuery.trim()) return;

    setIsSearchingSource(true);
    setTimeout(() => {
      addSourceToActive(sourceSearchQuery, "Website");
      setSourceSearchQuery("");
      setIsSearchingSource(false);
      alert(`已根据您的搜索“${sourceSearchQuery}”添加新来源。`);
    }, 1500);
  };

  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "ai",
      content:
        "你好！我是你的复习导师。我已经准备就绪。基于你勾选的资料，你可以问我任何关于该资料的内容，或者让我为你总结考点。",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [feynmanInput, setFeynmanInput] = useState("");
  const [isSourceModalOpen, setIsSourceModalOpen] = useState(false);
  const [tempNotebookTitle, setTempNotebookTitle] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [urlInput, setUrlInput] = useState("");
  const [isTextPasteMode, setIsTextPasteMode] = useState(false);
  const [pastedText, setPastedText] = useState("");
  const [pastedTitle, setPastedTitle] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  );
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [notebookCards, setNotebookCards] = useState<{
    title: string;
    count: number;
    date: string;
    id: string;
    emoji?: string;
    coverImage?: string;
  }[]>([
    {
      title: "系统动力学期末复习",
      count: 5,
      date: "2024年5月4日",
      id: "1",
      emoji: "🔌",
    },
    {
      title: "运筹学 - 单纯形法",
      count: 3,
      date: "昨天",
      id: "2",
      emoji: "⚙️",
    },
    { title: "财务会计准则 A2", count: 8, date: "3天前", id: "3", emoji: "📊" },
    {
      id: "4",
      title: "英语六级词汇精选",
      count: 12,
      date: "1周前",
      emoji: "📚",
    },
  ]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [savedNotes, setSavedNotes] = useState<
    { id: string; title: string; content: string; date: string }[]
  >([]);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
  const [customNotebookCover, setCustomNotebookCover] = useState<string | null>(null);
  const [customNotebookTitle, setCustomNotebookTitle] = useState("");

  const saveNote = () => {
    if (!noteTitle.trim()) return;
    const newNote = {
      id: Date.now().toString(),
      title: noteTitle,
      content: noteContent || "这是一条自动生成的笔记内容...",
      date: new Date().toLocaleDateString(),
    };
    setSavedNotes((prev) => [newNote, ...prev]);
    setNoteTitle("");
    setNoteContent("");
    setIsNoteModalOpen(false);
  };

  const activeNotebook =
    notebookCards.find((n) => n.id === activeNotebookId) || notebookCards[0];

  const notebookName = view === "hall" ? "" : activeNotebook.title;

  const [sources, setSources] = useState([
    {
      name: "2025H1全球电信设备市场，华为以31%领先..._财经...",
      icon: <FileText size={14} />,
      active: true,
    },
    {
      name: "HMD 准备了最新一排诺基亚功能手机....直到 2026 ...",
      icon: <FileText size={14} />,
      active: true,
    },
    { name: "Just a moment...", icon: <Globe size={14} />, active: true },
    {
      name: "Stephen Elop - Wikipedia",
      icon: <Globe size={14} />,
      active: false,
    },
    {
      name: "http://pdf.dfcfw.com/pdf/H301_AP202202281549...",
      icon: <FileText size={14} />,
      active: true,
    },
    {
      name: "https://assets.nextleap.app/submissions/NokiaRi...",
      icon: <Globe size={14} />,
      active: true,
    },
    {
      name: "「中翻」专访黄仁勋拆解 Nvidia 护城河：从 TPU ...",
      icon: <Video size={14} />,
      active: true,
    },
    {
      name: "专利流氓？诺基亚打官司摇钱_凤凰网",
      icon: <Globe size={14} />,
      active: true,
    },
    {
      name: "从全球第一到消失：诺基亚到底做错了什么？",
      icon: <Play size={14} />,
      active: true,
    },
    {
      name: "你每上网一秒都在付钱给 Nokia？揭开手机霸主侵...",
      icon: <Play size={14} />,
      active: true,
    },
    {
      name: "曾创2.5亿台销量神话的 Nokia，最终却被 iPhone ...",
      icon: <Play size={14} />,
      active: true,
    },
    {
      name: "英伟达为何豪掷10亿美元投资“过气”的诺基亚？这...",
      icon: <Zap size={14} />,
      active: true,
    },
  ]);

  const filteredSources = sources.filter((s) =>
    s.name.toLowerCase().includes(sourceSearchQuery.toLowerCase()),
  );

  const addSourceToActive = (
    name: string,
    type: "File" | "Website" | "Text" | "Image",
  ) => {
    const icons: Record<string, any> = {
      File: <FileCheck size={14} />,
      Website: <Globe size={14} />,
      Image: <ImageIcon size={14} />,
      Text: <Type size={14} />,
    };

    const newSource = {
      name,
      icon: icons[type] || <FileText size={14} />,
      active: true,
    };
    setSources((prev) => [newSource, ...prev]);
    setNotebookCards((prev) =>
      prev.map((nb) =>
        nb.id === activeNotebookId ? { ...nb, count: nb.count + 1 } : nb,
      ),
    );
  };

  const createNewNotebook = (
    names: string[],
    type: "File" | "Website" | "Text" | "Image" | "Empty",
  ) => {
    const newId = Date.now().toString();
    const nTitle = tempNotebookTitle.trim() || "未命名笔记本";
    const EMOJIS = [
      "📓",
      "🔮",
      "💡",
      "🚀",
      "🧠",
      "⚙️",
      "📊",
      "🔌",
      "🎯",
      "🎨",
      "🎹",
      "🔬",
    ];
    const newNB = {
      id: newId,
      title: nTitle,
      count: names.length,
      date: new Date().toLocaleDateString(),
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    };

    const icons: Record<string, any> = {
      File: <FileCheck size={14} />,
      Website: <Globe size={14} />,
      Text: <Type size={14} />,
      Image: <ImageIconBase size={14} />,
    };

    const newSources = names.map((name) => ({
      name,
      icon: icons[type] || <FileText size={14} />,
      active: true,
    }));

    setNotebookCards((prev) => [newNB, ...prev]);
    setSources(newSources);
    setActiveNotebookId(newId);
    setView("notebook");
    setTempNotebookTitle("");
    setIsSourceModalOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const fileNames = Array.from(files).map((file: File) => file.name);
      if (view === "hall") {
        createNewNotebook(fileNames, "File");
      } else {
        fileNames.forEach((name) => addSourceToActive(name, "File"));
      }
      setIsSourceModalOpen(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const fileNames = Array.from(files).map((file: File) => file.name);
      if (view === "hall") {
        createNewNotebook(fileNames, "Image");
      } else {
        fileNames.forEach((name) => addSourceToActive(name, "Image"));
      }
      setIsSourceModalOpen(false);
    }
  };

  const handleUrlSubmit = () => {
    if (!urlInput.trim()) return;
    let name = urlInput.replace(/^https?:\/\//, "").split("/")[0];
    if (name.length > 20) name = name.substring(0, 20) + "...";
    const finalName = name || urlInput;

    if (view === "hall") {
      createNewNotebook([finalName], "Website");
    } else {
      addSourceToActive(finalName, "Website");
    }
    setIsSourceModalOpen(false);
    setUrlInput("");
  };

  const handleTextSubmit = () => {
    if (!pastedTitle.trim()) return;
    if (view === "hall") {
      createNewNotebook([pastedTitle], "Text");
    } else {
      addSourceToActive(pastedTitle, "Text");
    }
    setIsSourceModalOpen(false);
    setIsTextPasteMode(false);
    setPastedText("");
    setPastedTitle("");
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
    }
  };

  const deleteNotebook = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotebookCards((prev) => prev.filter((nb) => nb.id !== id));
    setOpenMenuId(null);
  };

  const startEditing = (nb: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(nb.id);
    setEditValue(nb.title);
    setOpenMenuId(null);
  };

  const saveTitle = (id: string) => {
    setNotebookCards((prev) =>
      prev.map((nb) => (nb.id === id ? { ...nb, title: editValue } : nb)),
    );
    setEditingId(null);
  };

  const toggleSource = (name: string) => {
    setSources((prev) =>
      prev.map((s) => (s.name === name ? { ...s, active: !s.active } : s)),
    );
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = {
      id: Date.now().toString(),
      role: "user",
      content: chatInput,
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");

    // Mock AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          content: `针对你提到的“${userMsg.content}”，根据勾选的资料显示，这主要涉及到系统反馈回路中的正反馈抑制逻辑...`,
        },
      ]);
    }, 1000);
  };

  const startGeneration = (task: string) => {
    setIsGenerating(true);
    // 模拟处理 1.5s 后弹框或切换
    setTimeout(() => {
      setIsGenerating(false);
      alert(`${task} 处理完成！结果已同步至您的离线索引库。`);
    }, 1500);
  };

  useEffect(() => {
    const handleClickOutside = () => setOpenMenuId(null);
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  const chatEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="h-screen bg-app-bg text-zinc-200 selection:bg-indigo-500 selection:text-white flex flex-col overflow-hidden">
      {/* --- Main Header --- */}
      <header className="h-[60px] flex items-center justify-between px-6 border-b border-white/[0.03] bg-app-bg shrink-0 z-50">
        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-2 group cursor-pointer"
            onClick={() => setView("hall")}
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-500 blur-[8px] opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 transform group-hover:scale-105 transition-transform duration-500">
                <BookOpen size={14} className="text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-sm font-semibold text-zinc-200 ml-1 flex items-center gap-2">
            {view === "hall" ? (
              "Nexus Brain"
            ) : (
              <>
                <span>{activeNotebook.emoji || "📓"}</span>
                {notebookName}
              </>
            )}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {view === "notebook" && (
            <>
              <button
                onClick={() => setIsSourceModalOpen(true)}
                className="h-8 px-4 bg-white text-black text-[10px] font-black rounded-lg hover:bg-zinc-200 transition-all shadow-sm flex items-center gap-1.5"
              >
                <Plus size={14} strokeWidth={3} /> 创建笔记本
              </button>
              <button className="h-8 w-8 rounded-lg bg-white/[0.03] border border-white/[0.05] text-zinc-400 hover:text-white hover:bg-white/[0.06] flex items-center justify-center transition-all">
                <Settings size={14} />
              </button>
            </>
          )}

          {view === "hall" && (
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-700"
                size={16}
              />
              <input
                type="text"
                placeholder="搜索任何内容..."
                value={hallSearchQuery}
                onChange={(e) => setHallSearchQuery(e.target.value)}
                className="bg-zinc-900 border border-white/5 rounded-full py-1.5 pl-10 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500/30 w-72 transition-all placeholder:text-zinc-800 focus:bg-black"
              />
            </div>
          )}

          <div
            onClick={() => avatarInputRef.current?.click()}
            className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-80 transition-opacity active:scale-95 group relative ml-2"
          >
            <img
              src={avatarUrl}
              alt="avatar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Plus size={12} className="text-white" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* --- Content Area --- */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {view !== "hall" && (
            <div className="absolute bottom-8 right-8 z-[60]">
              <button
                onClick={() => setIsNoteModalOpen(true)}
                className="bg-white text-black px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-zinc-200 transition-all shadow-2xl active:scale-95 group"
              >
                <Pencil
                  size={16}
                  className="group-hover:rotate-12 transition-transform"
                />{" "}
                添加笔记
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {view === "hall" ? (
              <motion.div
                key="hall"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 overflow-y-auto px-12 py-10"
              >
                <div className="max-w-7xl mx-auto">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-medium text-white">
                      我的笔记本
                    </h2>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setIsSourceModalOpen(true)}
                        className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-zinc-200 transition-all shadow-lg active:scale-95"
                      >
                        <Plus size={16} /> 新建笔记本
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                    <div
                      onClick={() => setIsSourceModalOpen(true)}
                      className="studio-card h-60 border-dashed border-zinc-900 bg-transparent flex flex-col items-center justify-center group border-2 cursor-pointer hover:border-indigo-500/20 transition-all"
                    >
                      <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-all">
                        <Plus className="text-indigo-400" size={24} />
                      </div>
                      <span className="text-sm font-bold text-zinc-400 group-hover:text-zinc-300 transition-colors">
                        新建笔记本
                      </span>
                    </div>

                    {notebookCards
                      .filter((nb) =>
                        nb.title
                          .toLowerCase()
                          .includes(hallSearchQuery.toLowerCase()),
                      )
                      .map((nb, i) => (
                        <div
                          key={nb.id}
                          className={`studio-card h-60 flex flex-col justify-between group cursor-pointer active:scale-[0.98] relative ${nb.coverImage ? 'overflow-hidden border-transparent' : ''}`}
                          onClick={() => {
                            setActiveNotebookId(nb.id);
                            setView("notebook");
                            setActiveTab("studio");
                          }}
                        >
                          {nb.coverImage && (
                            <>
                              <img src={nb.coverImage} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500" alt="" />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent pointer-events-none" />
                            </>
                          )}
                          <div className="relative z-10">
                            <div className="flex items-start justify-between mb-6">
                              <div className="w-12 h-12 relative flex-shrink-0">
                                {nb.coverImage ? (
                                  <img src={nb.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover rounded-2xl" />
                                ) : (
                                  <span className="text-3xl grayscale group-hover:grayscale-0 transition-all duration-500 absolute inset-0 flex items-center justify-center">
                                    {nb.emoji || "📓"}
                                  </span>
                                )}
                              </div>
                              <div className="relative">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenMenuId(
                                      openMenuId === nb.id ? null : nb.id,
                                    );
                                  }}
                                  className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-zinc-600 hover:text-white transition-colors"
                                >
                                  <MoreVertical size={18} />
                                </button>

                                {openMenuId === nb.id && (
                                  <div className="absolute right-0 top-10 w-40 bg-[#161616] border border-white/5 rounded-2xl shadow-2xl z-[100] overflow-hidden py-1">
                                    <button
                                      onClick={(e) => startEditing(nb, e)}
                                      className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
                                    >
                                      <Pencil size={14} /> 修改标题
                                    </button>
                                    <button
                                      onClick={(e) => deleteNotebook(nb.id, e)}
                                      className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-rose-500/80 hover:bg-rose-500/10 hover:text-rose-500 transition-colors"
                                    >
                                      <Trash2 size={14} /> 删除
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>

                            {editingId === nb.id ? (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="mb-2"
                              >
                                <input
                                  autoFocus
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") saveTitle(nb.id);
                                    if (e.key === "Escape") setEditingId(null);
                                  }}
                                  onBlur={() => saveTitle(nb.id)}
                                  className="w-full bg-zinc-800 border border-indigo-500/30 rounded-lg py-1 px-2 text-sm text-white focus:outline-none"
                                />
                              </div>
                            ) : (
                              <h3 className="font-bold text-base mb-2 leading-tight text-zinc-200 group-hover:text-white transition-colors">
                                {nb.title}
                              </h3>
                            )}

                            <div className="text-xs text-zinc-500 font-medium">
                              {nb.date} · {nb.count} 个来源
                            </div>
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-all pt-4 border-t border-white/[0.03] flex justify-end">
                            <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 shadow-sm border border-indigo-500/20">
                              <ChevronRight size={16} />
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </motion.div>
            ) : view === "notebook" ? (
              <motion.div
                key="notebook"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex overflow-hidden"
              >
                {/* --- Column 1: Source (来源) --- */}
                <div
                  style={{
                    width: isSourcePanelCollapsed
                      ? "48px"
                      : previewSource
                        ? "max(400px, 30%)"
                        : `${sourceWidth}px`,
                  }}
                  className="shrink-0 border-r border-white/[0.05] bg-[#0c0c0c] flex flex-col overflow-hidden relative group/source transition-all duration-300"
                >
                  {previewSource ? (
                    <>
                      <div className="h-14 flex items-center justify-between px-4 shrink-0 border-b border-white/[0.03]">
                        <span className="text-xs font-bold text-zinc-300">
                          来源
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setPreviewSource(null)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-colors"
                          >
                            <X
                              size={14}
                              className="text-zinc-500 hover:text-white transition-colors"
                            />
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-hide">
                        <div className="flex items-start justify-between gap-4 mb-6">
                          <h1 className="text-xl sm:text-2xl font-bold text-zinc-100 leading-snug tracking-tight">
                            {previewSource.name}
                          </h1>
                        </div>

                        <div className="bg-[#18181b]/80 border border-white/[0.05] rounded-xl p-5 mb-8 relative overflow-hidden backdrop-blur-sm">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                          <div className="flex items-center gap-2 mb-3 relative z-10">
                            <Sparkles size={14} className="text-indigo-400" />
                            <h3 className="text-sm font-bold text-zinc-200">
                              来源指南
                            </h3>
                          </div>
                          <p className="text-sm text-zinc-400 leading-relaxed text-justify mb-4">
                            本段视频深刻剖析了诺基亚从全球手机霸主走向没落的历史教训，指出其失败并非源于缺乏技术储备，而是因为深陷于路径依赖。在苹果公司定义了智能手机新时代时，诺基亚仍固守着硬件耐用性和旧有的塞班系统，不仅低估了生态系统与用户体验的重要性，更在犹豫不决中错失了转型良机。最终，这种不愿自我革命的傲慢与守旧，使其即便在尝试与微软合作或推出惊艳的N9后仍无法挽回败局，沦为被时代抛弃的商业悲剧。
                          </p>

                          <div className="flex flex-wrap gap-2 relative z-10">
                            {[
                              "诺基亚的...",
                              "智能手机...",
                              "塞班系统...",
                              "商业战略...",
                              "创新与...",
                            ].map((tag, i) => (
                              <span
                                key={i}
                                className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] text-[11px] text-indigo-200/70 hover:bg-white/[0.05] hover:text-indigo-200 transition-colors cursor-pointer"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="text-zinc-300/90 text-[13px] sm:text-[14px] leading-[2] text-justify space-y-4">
                          <p>
                            世界第一跌到几乎消失而这一切只因一个动作华平你还记得那个熟悉的握手画面吗？那句科技以人为本曾享誉全球在那个时代
                            Nokia
                            不是一家手机公司他就是手机的标准答2013年当诺基亚宣布将手机业务卖给微软时其
                            CEO
                            约马奥里拉在发布会上老泪纵横他说出了那句令无数人唏嘘的话我们并没有做错什么但不知为什么我们输了真的没有做错吗？
                          </p>
                          <p>
                            这里是商业传奇今天我们聊聊诺基亚的黄昏在 200
                            年前后诺基亚就是无敌的代名词从 3310 到 N95
                            他几乎统治了人类对手机的全部想像接时耐用信号稳定他能抗汽车碾压能用来砸核桃甚至能在极端环境下保持通话他占据全球超过
                            40% 的市场份额市值一度高达 2500
                            亿美元没有人怀疑他的未来甚至连诺基亚自己也不怀疑但问题偏偏出在这里当一家公司赢得太久他就会开始相信一件事
                          </p>
                          <p>
                            2007年旧金山一个男人走上舞台他拿着一部没有键盘的手没有实体按键没有可更换电池甚至很多人熟悉的性能都没有这个人是
                            Steve Jobs 这部手机是 iPhone
                            全世界都在惊叹但诺基亚在笑他们认为这不过是一个昂贵的玩具一个没有键盘不能换电池的失败产品他们拆解了
                            iPhone 得出了一个专业结论信号差抗衰差成本高
                          </p>
                          <p>
                            他们没有意识到一件事这不是一部手机这是一个时代很多人以为诺基亚在技术上输了但其实他输在一件更可怕的是他用过去的成功定义了未来的标准廉价的优势一直是硬件耐用稳定成本控制智能手机的核心已经变了从硬件变成了系统应用生态而在这点上诺基亚几乎没有准备他们的系统是塞班一个功能机时代设计的系统...
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="h-14 flex items-center justify-between px-4 shrink-0 transition-all duration-300">
                        {!isSourcePanelCollapsed && (
                          <h2 className="text-xs font-bold text-zinc-300">
                            来源
                          </h2>
                        )}
                        <button
                          onClick={() =>
                            setIsSourcePanelCollapsed(!isSourcePanelCollapsed)
                          }
                          className={`w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-colors ${isSourcePanelCollapsed ? "mx-auto" : ""}`}
                        >
                          <PanelLeft size={16} />
                        </button>
                      </div>

                      {!isSourcePanelCollapsed && (
                        <div className="flex-1 flex flex-col p-4 overflow-hidden">
                          <button
                            onClick={() => setIsSourceModalOpen(true)}
                            className="w-full flex items-center justify-center gap-2 py-2.5 bg-transparent border border-white/[0.1] rounded-full text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-all mb-4"
                          >
                            <Plus size={14} /> 添加来源
                          </button>

                          <form
                            onSubmit={handleSourceSearch}
                            className="relative group mb-4 flex items-center bg-[#18181b] border border-white/[0.05] rounded-2xl p-1 focus-within:border-white/[0.1] transition-all"
                          >
                            <div className="pl-3 pr-2 flex items-center pointer-events-none">
                              {isSearchingSource ? (
                                <div className="w-3.5 h-3.5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <Search className="text-zinc-500" size={14} />
                              )}
                            </div>
                            <input
                              type="text"
                              placeholder="在网络中搜索新来源"
                              value={sourceSearchQuery}
                              onChange={(e) =>
                                setSourceSearchQuery(e.target.value)
                              }
                              disabled={isSearchingSource}
                              className="flex-1 bg-transparent py-1.5 min-w-0 text-[11px] text-white placeholder:text-zinc-500 focus:outline-none disabled:opacity-50"
                            />
                            <div className="flex items-center gap-1 pr-1 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  setSearchProvider((prev) =>
                                    prev === "Web" ? "Fast Research" : "Web",
                                  )
                                }
                                className="flex items-center gap-1 px-2.5 py-1.5 bg-white/[0.05] hover:bg-white/[0.1] rounded-xl text-[10px] text-zinc-300 font-bold transition-colors"
                              >
                                <Globe size={12} />{" "}
                                {searchProvider === "Web"
                                  ? "Web"
                                  : "Fast Research"}{" "}
                                <ChevronDown size={12} />
                              </button>
                              <button
                                type="submit"
                                className="w-7 h-7 flex items-center justify-center bg-white/[0.05] rounded-xl text-zinc-400 hover:text-white hover:bg-white/[0.1] transition-colors"
                              >
                                <ArrowRight size={14} />
                              </button>
                            </div>
                          </form>

                          <div
                            onClick={() => {
                              const allActive = filteredSources.every(
                                (s) => s.active,
                              );
                              setSources((prev) =>
                                prev.map((s) => {
                                  if (
                                    filteredSources.find(
                                      (fs) => fs.name === s.name,
                                    )
                                  ) {
                                    return { ...s, active: !allActive };
                                  }
                                  return s;
                                }),
                              );
                            }}
                            className="flex items-center justify-between px-1 mb-2 cursor-pointer group"
                          >
                            <span className="text-[11px] text-zinc-400">
                              选择所有来源
                            </span>
                            <button
                              className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${filteredSources.length > 0 && filteredSources.every((s) => s.active) ? "bg-[#3f3f46]" : "bg-[#27272a] hover:bg-[#3f3f46]"}`}
                            >
                              <Check
                                size={12}
                                className={
                                  filteredSources.length > 0 &&
                                  filteredSources.every((s) => s.active)
                                    ? "text-white"
                                    : "text-zinc-500"
                                }
                                strokeWidth={3}
                              />
                            </button>
                          </div>

                          <div className="flex-1 overflow-y-auto space-y-0.5 pr-1 scrollbar-hide">
                            {filteredSources.map((file, i) => (
                              <div
                                key={i}
                                onClick={() => setPreviewSource(file)}
                                className={`group flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all ${file.active ? "bg-white/[0.02]" : "hover:bg-white/[0.02]"}`}
                              >
                                <div className="flex items-center gap-3 overflow-hidden">
                                  <div
                                    className={`w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors text-zinc-400 bg-white/[0.05]`}
                                  >
                                    {file.icon}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div
                                      className={`text-[12px] truncate transition-colors ${file.active ? "text-zinc-200" : "text-zinc-400 group-hover:text-zinc-300"}`}
                                    >
                                      {file.name}
                                    </div>
                                  </div>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleSource(file.name);
                                  }}
                                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-all shrink-0 ml-2 ${file.active ? "bg-[#3f3f46]" : "border border-white/[0.1] bg-transparent"}`}
                                >
                                  {file.active && (
                                    <Check
                                      size={10}
                                      className="text-white"
                                      strokeWidth={3}
                                    />
                                  )}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {/* Handle */}
                  {!isSourcePanelCollapsed && !previewSource && (
                    <div
                      onMouseDown={startResizingSource}
                      className="absolute top-0 right-0 bottom-0 w-1 cursor-col-resize hover:bg-indigo-500/20 transition-colors z-[100]"
                    />
                  )}
                </div>

                {/* --- Column 2: Dialogue / Source Preview --- */}
                <div className="flex-1 flex flex-col bg-[#111111] overflow-hidden relative">
                  <div className="h-14 flex items-center justify-between px-6 shrink-0 border-b border-white/[0.03]">
                    <h2 className="text-xs font-bold text-zinc-300">对话</h2>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          alert("设置面板 - 调整 AI 模型与响应风格")
                        }
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-zinc-600 transition-colors"
                      >
                        <SlidersHorizontal size={14} />
                      </button>
                      <button
                        onClick={() => alert("更多选项")}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-zinc-600 transition-colors"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto px-12 py-10 scrollbar-hide">
                    {/* Summary Section matching screenshot */}
                    <div className="max-w-4xl mx-auto mb-4">
                      <div className="flex justify-end items-start mb-8">
                        <button
                          onClick={() => {
                            setCustomNotebookTitle(activeNotebook.title);
                            setCustomNotebookCover(activeNotebook.coverImage || null);
                            setIsCustomizeModalOpen(true);
                          }}
                          className="px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/5 text-[10px] font-bold text-zinc-400 hover:text-white hover:bg-white/10 flex items-center gap-2 transition-all"
                        >
                          <Plus size={14} /> 自定义
                        </button>
                      </div>

                      <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                        <div className="w-10 h-10 relative flex-shrink-0">
                          {activeNotebook.coverImage ? (
                            <img src={activeNotebook.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover rounded-xl" />
                          ) : (
                            <span className="text-3xl absolute inset-0 flex items-center justify-center">
                              {activeNotebook.emoji || "📓"}
                            </span>
                          )}
                        </div>
                        {activeNotebook.title}
                      </h1>
                      <div className="flex items-center gap-2 text-xs text-zinc-600 font-medium mb-8">
                        <span>16 个来源</span>
                        <span>·</span>
                        <span>2026年5月4日</span>
                      </div>

                      <p className="text-[13px] text-zinc-400 leading-[1.8] mb-8 font-medium">
                        这些资料全面回顾了诺基亚从辉煌到衰落的历程，并详细阐述了其在现代科技浪潮中的战略转型。内容涵盖了前首席执行官史蒂芬·埃洛普任期内的关键决策，例如极具争议的“燃烧平台”备忘录以及向
                        Windows Phone
                        系统的转变。随着移动设备业务最终被微软收购，诺基亚将重心转向了电信基础设施和
                        5G/6G
                        网络技术。最新的动态显示，通过与英伟达建立战略合作伙伴关系并获得其注资，诺基亚正致力于利用人工智能智能重塑通讯标准。目前，该公司已成功转型为一家专注于
                        AI 驱动网络和边缘计算的科技先驱。
                      </p>

                      {messages.length === 1 && (
                        <div className="flex flex-col gap-3 items-start mt-8">
                          {[
                            "诺基亚为何会从手机霸主走向衰落？",
                            "英伟达投资诺基亚对6G和AI网络意味着什么？",
                            "揭秘史蒂芬·埃洛普在诺基亚转型中的角色。",
                          ].map((q, i) => (
                            <button
                              key={i}
                              onClick={() => {
                                setChatInput(q);
                                const userMsg = {
                                  id: Date.now().toString(),
                                  role: "user",
                                  content: q,
                                };
                                setMessages((prev) => [...prev, userMsg]);
                                setChatInput("");
                              }}
                              className="px-6 py-2.5 rounded-full bg-white/[0.01] border border-white/[0.05] text-[11px] font-bold text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-all"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      )}

                      {messages.length > 1 && (
                        <div className="mt-8 space-y-6">
                          {messages.slice(1).map((msg) => (
                            <div
                              key={msg.id}
                              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-[13px] leading-[1.6] ${msg.role === "user" ? "bg-zinc-800 text-zinc-200" : "bg-transparent text-zinc-400"}`}
                              >
                                {msg.content}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div ref={chatEndRef} />
                  </div>

                  {/* Chat Input Bar */}
                  <div className="p-6 shrink-0 bg-[#111111]">
                    <div className="max-w-4xl mx-auto bg-[#1a1a1a] rounded-3xl p-2 flex items-center gap-1 border border-white/[0.05] focus-within:border-white/[0.1] transition-all">
                      <div className="flex items-center gap-1 pl-2">
                        <label className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.02] hover:bg-white/[0.05] text-zinc-500 hover:text-white cursor-pointer transition-all border border-white/[0.02]">
                          <input
                            type="file"
                            className="hidden"
                            multiple
                            accept=".txt,.pdf,.doc,.docx"
                          />
                          <Paperclip size={16} />
                        </label>
                        <label className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.02] hover:bg-white/[0.05] text-zinc-500 hover:text-white cursor-pointer transition-all border border-white/[0.02]">
                          <input
                            type="file"
                            className="hidden"
                            multiple
                            accept="image/*"
                          />
                          <ImageIconBase size={16} />
                        </label>
                      </div>
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                        placeholder="开始输入..."
                        className="flex-1 bg-transparent px-3 py-3 focus:outline-none text-sm placeholder:text-zinc-700"
                      />
                      <div className="flex items-center gap-3 pr-2">
                        <span className="text-[10px] font-bold text-zinc-700 uppercase tracking-widest leading-none hidden sm:block">
                          14 个来源
                        </span>
                        <button
                          onClick={handleSendMessage}
                          className="w-10 h-10 bg-zinc-900 border border-white/5 rounded-2xl flex items-center justify-center hover:bg-zinc-800 text-zinc-500 hover:text-white transition-all"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="text-center mt-4">
                      <span className="text-[9px] font-bold text-zinc-800 uppercase tracking-widest">
                        NotebookLM 提供的内容未必准确，因此请仔细核查回答内容。
                      </span>
                    </div>
                  </div>
                </div>

                {/* --- Column 3: Studio --- */}
                <div
                  style={{
                    width: isStudioPanelCollapsed ? "48px" : `${studioWidth}px`,
                  }}
                  className="shrink-0 border-l border-white/[0.05] bg-[#0c0c0c] flex flex-col overflow-hidden relative group/studio"
                >
                  {/* Handle */}
                  {!isStudioPanelCollapsed && (
                    <div
                      onMouseDown={startResizingStudio}
                      className="absolute top-0 left-0 bottom-0 w-1 cursor-col-resize hover:bg-indigo-500/20 transition-colors z-[100]"
                    />
                  )}

                  <div className="h-14 flex items-center px-4 shrink-0 border-b border-white/[0.03] justify-between transition-all duration-300">
                    {!isStudioPanelCollapsed && (
                      <h2 className="text-xs font-bold text-zinc-300">
                        Studio
                      </h2>
                    )}
                    <button
                      onClick={() =>
                        setIsStudioPanelCollapsed(!isStudioPanelCollapsed)
                      }
                      className={`w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-colors ${isStudioPanelCollapsed ? "mx-auto" : ""}`}
                    >
                      <PanelRight size={16} />
                    </button>
                  </div>

                  {!isStudioPanelCollapsed && (
                    <div className="flex-1 flex flex-col p-5 overflow-y-auto overflow-x-hidden scrollbar-hide">
                      <div className="grid grid-cols-2 gap-2 mb-10">
                        {[
                          { icon: <Zap size={14} />, label: "知识概览" },
                          { icon: <MessageSquare size={14} />, label: "闪卡" },
                          { icon: <Sigma size={14} />, label: "公式" },
                          { icon: <GraduationCap size={14} />, label: "测验" },
                          { icon: <FileText size={14} />, label: "模拟考试" },
                          { icon: <Brain size={14} />, label: "深度费曼" },
                          { icon: <AlertTriangle size={14} />, label: "错题集" },
                          { icon: <BrainCircuit size={14} />, label: "思维导图" },
                        ].map((tool, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              if (tool.label === "深度费曼") setView("feynman");
                              else if (tool.label === "知识概览") setView("knowledge_overview");
                              else if (tool.label === "闪卡") setView("flashcards");
                              else if (tool.label === "公式") setView("formulas");
                              else if (tool.label === "测验") setView("quiz");
                              else if (tool.label === "模拟考试") setView("mock_exam");
                              else if (tool.label === "错题集") setView("mistakes");
                              else if (tool.label === "思维导图") setView("mindmap");
                            }}
                            className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] transition-all hover:bg-white/[0.05] group"
                          >
                            <div className="w-7 h-7 rounded-lg bg-zinc-950 border border-white/[0.02] flex items-center justify-center text-zinc-600 group-hover:text-indigo-400 transition-colors shrink-0">
                              {tool.icon}
                            </div>
                            <span className="text-[10px] font-bold text-zinc-600 group-hover:text-zinc-400 truncate flex-1 text-left">
                              {tool.label}
                            </span>
                            <ChevronRight
                              size={10}
                              className="text-zinc-800 group-hover:text-zinc-600 shrink-0"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : view === "feynman" ? (
              /* --- Feynman Workspace Flow --- */
              <motion.div
                key="feynman"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col overflow-hidden px-4"
              >
                <div className="p-16 max-w-5xl mx-auto w-full">
                  <div className="flex items-center gap-6 mb-16">
                    <button
                      onClick={() => setView("notebook")}
                      className="w-11 h-11 flex items-center justify-center bg-white/[0.02] border border-white/5 rounded-full hover:bg-white/5 transition-all text-zinc-500"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <div>
                      <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
                        Feynman Learning Protocol
                      </h2>
                      <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                        Active teaching through simulated logic verification
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-8 mb-16">
                    {[
                      {
                        label: "Core Framework",
                        icon: <Zap size={14} />,
                        active: true,
                      },
                      {
                        label: "Conflict Detection",
                        icon: <MessageSquare size={14} />,
                        active: false,
                      },
                      {
                        label: "Deep Validation",
                        icon: <GraduationCap size={14} />,
                        active: false,
                      },
                    ].map((step, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 p-4 rounded-3xl border transition-all ${step.active ? "bg-indigo-600/5 border-indigo-500/20 text-indigo-400" : "bg-transparent border-white/[0.03] text-zinc-800"}`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center ${step.active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "bg-zinc-950"}`}
                        >
                          {step.icon}
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider">
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="studio-card !p-0 border-none shadow-3xl bg-transparent">
                    <div className="bg-[#0a0a0a] rounded-[2.5rem] border border-white/[0.05] p-12 space-y-10 relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600" />
                      <div className="flex gap-5">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 animate-pulse shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
                        <div className="flex-1">
                          <div className="text-indigo-400 font-bold text-[10px] tracking-widest uppercase mb-3">
                            AI Mentor Prompt
                          </div>
                          <p className="text-xl text-zinc-200 leading-relaxed font-medium">
                            "Explain the concept of feedback loops in your own
                            words. Focus on how delay impacts system stability
                            based on the source documents."
                          </p>
                        </div>
                      </div>

                      <div className="bg-white/[0.02] rounded-3xl p-8 min-h-[360px] focus-within:bg-white/[0.03] transition-all border border-white/[0.02] focus-within:border-indigo-500/10 shadow-inner">
                        <textarea
                          value={feynmanInput}
                          onChange={(e) => setFeynmanInput(e.target.value)}
                          className="w-full h-64 bg-transparent border-none text-zinc-200 placeholder:text-zinc-800 resize-none focus:outline-none text-xl leading-relaxed font-medium"
                          placeholder="Start your explanation here..."
                        />
                      </div>

                      <div className="flex justify-between items-center pt-4">
                        <div className="flex items-center gap-6">
                          <div className="flex flex-col">
                            <span className="text-[9px] text-zinc-700 font-bold uppercase tracking-widest mb-1">
                              Active Context
                            </span>
                            <span className="text-xs text-zinc-400 font-bold uppercase">
                              {sources.filter((s) => s.active).length} Source
                              Fragments
                            </span>
                          </div>
                          <div className="w-px h-6 bg-white/5" />
                          <div className="flex flex-col">
                            <span className="text-[9px] text-zinc-700 font-bold uppercase tracking-widest mb-1">
                              Detection Level
                            </span>
                            <span className="text-xs text-indigo-400 font-bold uppercase">
                              High Precision
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => startGeneration("Feynman Diagnosis")}
                          disabled={!feynmanInput.trim()}
                          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-white px-10 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center gap-3 transition-all active:scale-95 shadow-2xl shadow-indigo-600/30 group/btn"
                        >
                          <Send
                            size={18}
                            className="group-hover/btn:translate-x-1 transition-transform"
                          />
                          Process explanation
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : view === "knowledge_overview" ? (
              <KnowledgeOverview onBack={() => { setView("notebook"); setActiveTab("studio"); }} />
            ) : view === "flashcards" ? (
              <Flashcards onBack={() => { setView("notebook"); setActiveTab("studio"); }} />
            ) : view === "formulas" ? (
              <Formulas onBack={() => { setView("notebook"); setActiveTab("studio"); }} />
            ) : view === "quiz" ? (
              <Quiz onBack={() => { setView("notebook"); setActiveTab("studio"); }} />
            ) : view === "mock_exam" ? (
              <MockExam onBack={() => { setView("notebook"); setActiveTab("studio"); }} />
            ) : view === "mistakes" ? (
              <MistakeBook onBack={() => { setView("notebook"); setActiveTab("studio"); }} />
            ) : view === "mindmap" ? (
              <MindMap onBack={() => { setView("notebook"); setActiveTab("studio"); }} />
            ) : null}
          </AnimatePresence>
        </main>
      </div>

      {/* --- Source Addition Modal --- */}
      <AnimatePresence>
        {isSourceModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSourceModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0d0d0d] border border-white/5 rounded-[2.5rem] shadow-3xl overflow-hidden"
            >
              <div className="p-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    {isTextPasteMode && (
                      <button
                        onClick={() => setIsTextPasteMode(false)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/5 text-zinc-600 transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>
                    )}
                    <h3 className="text-xl font-bold text-white">
                      {isTextPasteMode ? "插入文字" : "添加来源"}
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      setIsSourceModalOpen(false);
                      setIsTextPasteMode(false);
                    }}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 text-zinc-600 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {isTextPasteMode ? (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-700">
                        标题
                      </label>
                      <input
                        type="text"
                        autoFocus
                        placeholder="为这段文字起个名字..."
                        value={pastedTitle}
                        onChange={(e) => setPastedTitle(e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/[0.05] focus:border-indigo-500/30 rounded-xl py-3 px-4 text-sm focus:outline-none transition-all placeholder:text-zinc-800"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-700">
                        内容
                      </label>
                      <textarea
                        placeholder="在此粘贴或输入内容..."
                        value={pastedText}
                        onChange={(e) => setPastedText(e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/[0.05] focus:border-indigo-500/30 rounded-2xl py-4 px-4 text-sm focus:outline-none transition-all placeholder:text-zinc-800 h-64 resize-none"
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setIsTextPasteMode(false)}
                        className="flex-1 py-4 rounded-2xl text-sm font-bold text-zinc-500 hover:bg-white/5 transition-all"
                      >
                        取消
                      </button>
                      <button
                        onClick={handleTextSubmit}
                        disabled={!pastedTitle.trim() || !pastedText.trim()}
                        className="flex-2 py-4 bg-indigo-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all disabled:opacity-50 disabled:grayscale"
                      >
                        插入
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Notebook Title Input (Only when creating new) */}
                    {view === "hall" && !isTextPasteMode && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-700">
                          笔记本名称
                        </label>
                        <input
                          type="text"
                          placeholder="为您的新笔记本起个名字..."
                          value={tempNotebookTitle}
                          onChange={(e) => setTempNotebookTitle(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/[0.05] focus:border-indigo-500/30 rounded-xl py-3 px-4 text-sm focus:outline-none transition-all placeholder:text-zinc-800"
                        />
                      </div>
                    )}

                    {/* Search / URL Input */}
                    <div className="relative group">
                      <Search
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-indigo-400 transition-colors"
                        size={18}
                      />
                      <input
                        type="text"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleUrlSubmit()
                        }
                        placeholder="在新网络中搜索新来源或粘贴链接..."
                        className="w-full bg-white/[0.02] border border-white/[0.05] focus:border-indigo-500/30 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none transition-all placeholder:text-zinc-800"
                      />
                      <button
                        onClick={handleUrlSubmit}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-indigo-600/10 text-indigo-400 rounded-lg hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    {/* Drag & Drop Area */}
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-white/[0.03] rounded-3xl p-12 flex flex-col items-center justify-center gap-4 hover:border-indigo-500/20 transition-colors cursor-pointer group active:scale-[0.99]"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-white/[0.02] flex items-center justify-center text-zinc-800 group-hover:text-indigo-400 transition-all">
                        <FileUp size={32} />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-zinc-400">
                          或拖放文件
                        </p>
                        <p className="text-[11px] text-zinc-700 mt-1 uppercase tracking-widest font-bold">
                          PDF、图片、文档、音频 等等
                        </p>
                      </div>
                    </div>

                    {/* Grid of Actions */}
                    <div
                      className={`grid grid-cols-2 ${view === "hall" ? "sm:grid-cols-4" : "sm:grid-cols-3"} gap-4`}
                    >
                      {[
                        {
                          type: "File",
                          icon: <FileUp size={20} />,
                          label: "上传文件",
                          action: () => fileInputRef.current?.click(),
                        },
                        {
                          type: "Image",
                          icon: <ImageIconBase size={20} />,
                          label: "上传图片",
                          action: () => imageInputRef.current?.click(),
                        },
                        {
                          type: "Text",
                          icon: <Type size={20} />,
                          label: "复制的文字",
                          action: () => setIsTextPasteMode(true),
                        },
                        ...(view === "hall"
                          ? [
                              {
                                type: "Empty",
                                icon: <BookOpen size={20} />,
                                label: "创建空笔记本",
                                action: () => createNewNotebook([], "Empty"),
                              },
                            ]
                          : []),
                      ].map((btn) => (
                        <button
                          key={btn.type}
                          onClick={btn.action}
                          className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-indigo-500/5 hover:border-indigo-500/20 transition-all group active:scale-95"
                        >
                          <div className="w-10 h-10 rounded-xl bg-zinc-950 flex items-center justify-center text-zinc-700 group-hover:text-indigo-400 transition-all shadow-inner border border-white/[0.02]">
                            {btn.icon}
                          </div>
                          <span className="text-[10px] font-bold text-zinc-600 group-hover:text-zinc-400">
                            {btn.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Note Naming Modal */}
      <AnimatePresence>
        {isNoteModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNoteModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="w-full max-w-md bg-[#111] border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative z-10 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Pencil size={18} />
                </div>
                <h3 className="text-lg font-bold text-white">保存并命名笔记</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-700 mb-2 block">
                    笔记标题
                  </label>
                  <input
                    type="text"
                    autoFocus
                    placeholder="输入笔记名称..."
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveNote()}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500/30 transition-all text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-700 mb-2 block">
                    预览内容 (可选)
                  </label>
                  <textarea
                    placeholder="简要记下笔记的核心内容..."
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500/30 transition-all text-white h-24 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setIsNoteModalOpen(false)}
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-zinc-500 hover:bg-white/5 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={saveNote}
                  disabled={!noteTitle.trim()}
                  className="flex-1 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
                >
                  保存笔记
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Customize Modal */}
      <AnimatePresence>
        {isCustomizeModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCustomizeModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="w-full max-w-2xl bg-[#1e1e1e] rounded-3xl shadow-2xl overflow-hidden relative z-10"
            >
             <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">自定义"{activeNotebook.title}"的体验</h3>
                <button 
                  onClick={() => setIsCustomizeModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mb-6">
                <div className="w-full h-48 bg-[#18181b] rounded-2xl border border-white/5 flex items-center justify-center relative overflow-hidden group">
                  {customNotebookCover ? (
                     <img src={customNotebookCover} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <ImageIconBase className="text-white/5 absolute right-4 bottom-4 w-32 h-32" />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    id="cover-upload"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setCustomNotebookCover(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  <label htmlFor="cover-upload" className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 hover:cursor-pointer text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 backdrop-blur-md transition-colors">
                    <Upload size={14} /> 上传
                  </label>
                </div>
              </div>

              <div className="mb-8">
                <div className="relative group/input">
                    <input 
                      type="text" 
                      value={customNotebookTitle} 
                      onChange={(e) => setCustomNotebookTitle(e.target.value)}
                      className="w-full bg-transparent border border-white/10 focus:border-white/30 rounded-xl px-4 py-6 text-sm text-white focus:outline-none transition-colors peer"
                      placeholder=" "
                    />
                    <label className="absolute left-4 top-2 text-[10px] uppercase font-bold tracking-wider text-zinc-500 transition-all peer-focus:text-zinc-300">
                      笔记本名称
                    </label>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setNotebookCards(prev => prev.map(nb => nb.id === activeNotebook.id ? {
                      ...nb,
                      title: customNotebookTitle,
                      coverImage: customNotebookCover || undefined
                    } : nb));
                    setIsCustomizeModalOpen(false);
                  }}
                  className="px-6 py-2.5 bg-white/10 text-white rounded-full text-sm font-bold hover:bg-white/20 transition-all"
                >
                  完成
                </button>
              </div>
             </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <input
        type="file"
        multiple
        hidden
        ref={fileInputRef}
        onChange={handleFileUpload}
      />

      <input
        type="file"
        accept="image/*"
        multiple
        hidden
        ref={imageInputRef}
        onChange={handleImageUpload}
      />

      <input
        type="file"
        accept="image/*"
        hidden
        ref={avatarInputRef}
        onChange={handleAvatarChange}
      />
    </div>
  );
}
