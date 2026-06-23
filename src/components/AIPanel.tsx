import React, { useState, useRef } from "react";
import { DocumentStyle, DocumentType } from "../types";
import { 
  Sparkles, 
  Upload, 
  FileImage, 
  Wand2, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Clipboard,
  FileSpreadsheet
} from "lucide-react";

interface AIPanelProps {
  onStyleExtracted: (style: DocumentStyle) => void;
  onContentGenerated: (markdown: string, titleName: string, docType: DocumentType) => void;
  currentStyle: DocumentStyle;
}

export const AIPanel: React.FC<AIPanelProps> = ({
  onStyleExtracted,
  onContentGenerated,
  currentStyle,
}) => {
  // Analytical state
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analyzerText, setAnalyzerText] = useState<string>("");
  const [selectedImage, setSelectedImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisSuccess, setAnalysisSuccess] = useState<boolean>(false);

  // Content Generation state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [topicPrompt, setTopicPrompt] = useState<string>("2026年度智能城市边缘物联网部署标准与算力隔离策略白皮书");
  const [docType, setDocType] = useState<DocumentType>("Strategic Proposal");
  const [genError, setGenError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // 1. File drag & drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setAnalysisError("🚫 仅支持上传图片进行排版风格分析（如 PNG, JPG 截图等）");
      return;
    }

    setAnalysisError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64String = e.target?.result as string;
      const cleanBase64 = base64String.split(",")[1];
      setSelectedImage({
        base64: cleanBase64,
        mimeType: file.type,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Convert uploaded/dragged screenshots of documents to structured style
  const triggerStyleAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setAnalysisSuccess(false);

    try {
      const response = await fetch("/api/analyze-style", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: selectedImage?.base64 || null,
          mimeType: selectedImage?.mimeType || null,
          description: analyzerText || "精美企业战略报告，强调严谨的大比例标题与左边高亮色饰条，偏向Georgia主文章"
        }),
      });

      const data = await response.json();
      if (data.success && data.style) {
        onStyleExtracted(data.style);
        setAnalysisSuccess(true);
      } else {
        throw new Error(data.error || "提取风格遭到服务器拒绝。");
      }
    } catch (e: any) {
      console.error(e);
      setAnalysisError(e.message || "由于网络或API密钥未定义，未能成功与AI服务器达成交互。");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Run Gemini Content AI engine to formulate specimens
  const triggerContentGeneration = async () => {
    setIsGenerating(true);
    setGenError(null);

    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: topicPrompt,
          documentType: docType,
          styleProfile: currentStyle,
        }),
      });

      const data = await response.json();
      if (data.success && data.markdown) {
        onContentGenerated(data.markdown, topicPrompt, docType);
      } else {
        throw new Error(data.error || "发生未知生成障碍。");
      }
    } catch (e: any) {
      console.error(e);
      setGenError(e.message || "AI 生成模拟内容超时，请检查您的 SECRET 网络连接。");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 overflow-y-auto max-h-[85vh] pr-1">
      
      {/* SECTION A: REPLICA LAB (REVERSE-ENGINEER STYLE FROM SCREENS) */}
      <div className="bg-slate-950/40 p-5 border border-slate-800 rounded-xl space-y-4">
        <div className="flex items-center gap-2 text-slate-100 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>AI 真迹复刻实验室 (Layout Reverse Lab)</span>
        </div>
        
        <p className="text-xs text-slate-400 leading-relaxed font-serif">
          上传您 local PC 电脑中那三份 PDF 的排版截图，或者直接在下方描述设计。
          AI 会为您反分析出 hex 调色盘、字体大小、甚至页眉线和边距规则！
        </p>

        {/* Drag & drop upload target */}
        <div 
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed p-6 rounded-lg text-center cursor-pointer transition-all ${
            dragActive 
            ? "border-amber-400 bg-amber-400/5" 
            : selectedImage 
              ? "border-emerald-500/50 bg-emerald-500/5" 
              : "border-slate-800 hover:border-slate-700 bg-slate-900/60"
          }`}
        >
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileInput}
            className="hidden" 
            accept="image/*"
          />

          <div className="flex flex-col items-center gap-2">
            {selectedImage ? (
              <>
                <FileImage className="w-10 h-10 text-emerald-400" />
                <span className="text-xs text-emerald-300 font-medium">📄 截图已锁定！已就绪进行分析</span>
                <span className="text-[10px] text-slate-500 font-mono">（您可以点击替换以此进行新设计）</span>
              </>
            ) : (
              <>
                <Upload className="w-8 h-8 text-slate-500" />
                <span className="text-xs text-slate-300">拖拽或点击上传您的 PDF 排版截图 (Screenshots)</span>
                <span className="text-[10px] text-slate-500">支持 standard PNG, JPG - 识别率最高</span>
              </>
            )}
          </div>
        </div>

        {/* Textual layout assistant */}
        <div className="space-y-1">
          <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">
            微调或补充说明 (Layout Text Guidelines)
          </label>
          <textarea
            value={analyzerText}
            onChange={(e) => setAnalyzerText(e.target.value)}
            placeholder="例如：主颜色是那种很深沉的酒红色，有双横线页眉，副标题字很小，看起来很有欧洲学术报纸的味道，采用Georgia体。"
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 min-h-[70px] focus:border-amber-400 focus:outline-none placeholder:text-slate-600"
          />
        </div>

        {/* Action Button for analyze */}
        <button
          onClick={triggerStyleAnalysis}
          disabled={isAnalyzing || (!selectedImage && !analyzerText)}
          className={`w-full py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            isAnalyzing 
            ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
            : "bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-md active:scale-[0.98]"
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>AI 深度反向解构排版中...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span>提取并应用当前风格配置 (Extract Style)</span>
            </>
          )}
        </button>

        {/* Success and error notifications */}
        {analysisSuccess && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs rounded-lg flex gap-2 items-center">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>🎉 复刻成功！AI 已经反向提取出配色方案和版心空间，并在 A4 预览中即刻生效。</span>
          </div>
        )}

        {analysisError && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-350 text-xs rounded-lg flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
            <div className="space-y-1">
              <span className="font-semibold block">提取遇到意外阻隔</span>
              <p className="text-[11px] leading-relaxed opacity-90">{analysisError}</p>
            </div>
          </div>
        )}
      </div>

      {/* SECTION B: CONTENT SIMULATOR (DRAFT REPORTS CONFORMING TO STYLE) */}
      <div className="bg-slate-950/40 p-5 border border-slate-800 rounded-xl space-y-4">
        <div className="flex items-center gap-2 text-slate-100 font-bold text-xs uppercase tracking-wider">
          <Clipboard className="w-4 h-4 text-teal-400" />
          <span>模拟商业文本内容生成器 (Content Simulator)</span>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed font-serif">
          当您拥有了完美的 PDF 排版样式，您可以让 AI 撰写一个行业专属的主题报告，
          我们将立刻采用当前的样式表绘制这个报告，检验排版精细度。
        </p>

        {/* Topic Input */}
        <div className="space-y-1">
          <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">报告主题或项目描述</label>
          <input
            type="text"
            value={topicPrompt}
            onChange={(e) => setTopicPrompt(e.target.value)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-teal-400 focus:outline-none"
          />
        </div>

        {/* Document categorization selection */}
        <div className="space-y-1">
          <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">文书体裁类别</label>
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value as DocumentType)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-teal-400 focus:outline-none"
          >
            <option value="Strategic Proposal">📈 招投标商业提案 (Strategic Proposal)</option>
            <option value="Analytical Report">📊 年度宏观分析白皮书 (Analytical Report)</option>
            <option value="Product Manual">⚙️ 工业级技术部署手册 (Product Manual)</option>
            <option value="Executive Brief">📝 董事会议决议草案 (Executive Brief)</option>
            <option value="Policy Guideline">🛡️ 信息机密防卷准则 (Policy Guideline)</option>
          </select>
        </div>

        {/* Action button trigger for content */}
        <button
          onClick={triggerContentGeneration}
          disabled={isGenerating || !topicPrompt}
          className={`w-full py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            isGenerating 
            ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
            : "bg-teal-500 text-slate-950 hover:bg-teal-400 shadow-md active:scale-[0.98]"
          }`}
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>双发计算芯片正在执笔撰稿中...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span>快速撰写样本到当前风格 A4 纸 (Generate Specimen)</span>
            </>
          )}
        </button>

        {genError && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-xs rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>网络繁忙，内容生成重试中：{genError}</span>
          </div>
        )}
      </div>

    </div>
  );
};
