import React from "react";
import { DocumentStyle, STYLE_PRESETS } from "../types";
import { 
  Palette, 
  Type, 
  Settings, 
  Layout, 
  Compass, 
  Maximize, 
  ListOrdered,
  Layers,
  Heart,
  ChevronDown,
  RotateCcw
} from "lucide-react";

interface StylePanelProps {
  style: DocumentStyle;
  onChange: (updated: DocumentStyle) => void;
}

export const StylePanel: React.FC<StylePanelProps> = ({ style, onChange }) => {
  // Common premium font pairings for corporate documents
  const SANS_FONTS = ["Inter", "Space Grotesk", "Montserrat", "JetBrains Mono", "SF Pro Display"];
  const SERIF_FONTS = ["Georgia", "Playfair Display", "Lora", "PT Serif", "Garamond"];

  // Helper to change an individual style parameter
  const updateProp = (key: keyof DocumentStyle, value: any) => {
    onChange({
      ...style,
      [key]: value
    });
  };

  // Color chips presets for quick premium picks
  const PRIMARY_COLOR_PRESETS = ["#0F172A", "#1E3A8A", "#450A0A", "#064E3B", "#1C1917", "#312E81"];
  const ACCENT_COLOR_PRESETS = ["#D97706", "#0D9488", "#EAB308", "#DC2626", "#4F46E5", "#059669"];
  const BACKGROUND_COLOR_PRESETS = ["#FFFFFF", "#F8FAFC", "#FAF9F6", "#F3F4F6", "#FAF8F5", "#F2F4F3"];

  return (
    <div className="space-y-6 overflow-y-auto max-h-[85vh] pr-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
      
      {/* 1. Theme Presets Section */}
      <div className="bg-slate-950/40 p-4 border border-slate-800 rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-slate-200 font-semibold text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4 text-amber-400" />
          <span>选择精选风骨预设 (Aesthetic Presets)</span>
        </div>
        <p className="text-[11px] text-slate-400">
          极力推荐：一键切换经过精心度量的经典商业报告、白皮书或技术规范模板排版。
        </p>

        <div className="grid grid-cols-1 gap-2 pt-1">
          {STYLE_PRESETS.map((p, index) => {
            const isSelected = style.themeName === p.themeName;
            return (
              <button
                key={index}
                onClick={() => onChange(p)}
                className={`w-full text-left px-3.5 py-3 rounded-lg border text-xs transition-all flex justify-between items-center ${
                  isSelected 
                  ? "bg-amber-400/10 border-amber-400 text-slate-100 shadow-md" 
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800/80"
                }`}
              >
                <div className="space-y-1 truncate pr-2">
                  <span className="font-semibold block">{p.themeName}</span>
                  <span className="text-[10px] text-slate-400 block truncate font-serif">
                    {p.editorialFocus}
                  </span>
                </div>
                <div className="flex gap-1 shrink-0">
                  <div className="w-3.5 h-3.5 rounded-full border border-slate-700" style={{ backgroundColor: p.primaryColor }} />
                  <div className="w-3.5 h-3.5 rounded-full border border-slate-700" style={{ backgroundColor: p.accentColor }} />
                  <div className="w-3.5 h-3.5 rounded-full border border-slate-700" style={{ backgroundColor: p.backgroundColor }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Color Science Section */}
      <div className="bg-slate-950/40 p-4 border border-slate-800 rounded-xl space-y-4">
        <div className="flex items-center gap-2 text-slate-200 font-semibold text-xs uppercase tracking-wider border-b border-slate-850 pb-2">
          <Palette className="w-4 h-4 text-teal-400" />
          <span>色彩方案中心 (Color Palette Science)</span>
        </div>

        {/* Primary Color selection */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">1. 主色 (Primary Title/Band)</span>
            <span className="text-slate-400 font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{style.primaryColor}</span>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={style.primaryColor} 
              onChange={(e) => updateProp("primaryColor", e.target.value)}
              className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
            />
            <div className="flex flex-wrap gap-1.5 flex-1">
              {PRIMARY_COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  onClick={() => updateProp("primaryColor", color)}
                  className={`w-6 h-6 rounded-full border transition-all ${style.primaryColor === color ? "scale-110 ring-2 ring-amber-400" : "border-slate-800 hover:scale-105"}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Accent Color selection */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">2. 强调色 (Accent Divider/Tags)</span>
            <span className="text-slate-400 font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{style.accentColor}</span>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={style.accentColor} 
              onChange={(e) => updateProp("accentColor", e.target.value)}
              className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
            />
            <div className="flex flex-wrap gap-1.5 flex-1">
              {ACCENT_COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  onClick={() => updateProp("accentColor", color)}
                  className={`w-6 h-6 rounded-full border transition-all ${style.accentColor === color ? "scale-110 ring-2 ring-amber-400" : "border-slate-800 hover:scale-105"}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Paper Background Color selection */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">3. 纸张底色 (Paper Background/Muted)</span>
            <span className="text-slate-400 font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{style.backgroundColor}</span>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={style.backgroundColor} 
              onChange={(e) => updateProp("backgroundColor", e.target.value)}
              className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
            />
            <div className="flex flex-wrap gap-1.5 flex-1">
              {BACKGROUND_COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  onClick={() => updateProp("backgroundColor", color)}
                  className={`w-6 h-6 rounded-full border transition-all ${style.backgroundColor === color ? "scale-110 ring-2 ring-amber-400" : "border-slate-800 hover:scale-105"}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Body Text selection */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">4. 正文颜色 (Body Text Muted)</span>
            <span className="text-slate-400 font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{style.textColor}</span>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={style.textColor} 
              onChange={(e) => updateProp("textColor", e.target.value)}
              className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
            />
            <div className="flex gap-2">
              <button 
                onClick={() => updateProp("textColor", "#1E293B")} 
                className="px-2.5 py-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-[11px] rounded"
              >
                深炭灰 (Charcoal)
              </button>
              <button 
                onClick={() => updateProp("textColor", "#1F2329")} 
                className="px-2.5 py-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-[11px] rounded"
              >
                天然黑 (Onyx)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Typography Selection Section */}
      <div className="bg-slate-950/40 p-4 border border-slate-800 rounded-xl space-y-4">
        <div className="flex items-center gap-2 text-slate-200 font-semibold text-xs uppercase tracking-wider border-b border-slate-850 pb-2">
          <Type className="w-4 h-4 text-purple-400" />
          <span>字体与排版层级 (Typography Matching)</span>
        </div>

        {/* Sans Font selector */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">无衬线字体 (Sans-serif - 现代科技/信息设计)</label>
          <select
            value={style.fontSans}
            onChange={(e) => updateProp("fontSans", e.target.value)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-purple-400 focus:outline-none"
          >
            {SANS_FONTS.map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        {/* Serif Font selector */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">衬线体字体 (Serif - 经典研究/高级报告)</label>
          <select
            value={style.fontSerif}
            onChange={(e) => updateProp("fontSerif", e.target.value)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-purple-400 focus:outline-none"
          >
            {SERIF_FONTS.map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        {/* Preference Toggles */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="space-y-1">
            <span className="block text-[10px] text-slate-400 uppercase tracking-widest">标题字体偏好</span>
            <div className="flex rounded-md overflow-hidden border border-slate-800">
              <button
                onClick={() => updateProp("headingFontPreference", "sans")}
                className={`flex-1 py-1.5 text-[11px] transition-all font-medium ${style.headingFontPreference === "sans" ? "bg-purple-500 text-white" : "bg-slate-900 text-slate-400 hover:bg-slate-850"}`}
              >
                HEADING Sans
              </button>
              <button
                onClick={() => updateProp("headingFontPreference", "serif")}
                className={`flex-1 py-1.5 text-[11px] transition-all font-medium ${style.headingFontPreference === "serif" ? "bg-purple-500 text-white" : "bg-slate-900 text-slate-400 hover:bg-slate-850"}`}
              >
                HEADING Serif
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <span className="block text-[10px] text-slate-400 uppercase tracking-widest">正文字体偏好</span>
            <div className="flex rounded-md overflow-hidden border border-slate-800">
              <button
                onClick={() => updateProp("bodyFontPreference", "sans")}
                className={`flex-1 py-1.5 text-[11px] transition-all font-medium ${style.bodyFontPreference === "sans" ? "bg-purple-500 text-white" : "bg-slate-900 text-slate-400 hover:bg-slate-850"}`}
              >
                BODY Sans
              </button>
              <button
                onClick={() => updateProp("bodyFontPreference", "serif")}
                className={`flex-1 py-1.5 text-[11px] transition-all font-medium ${style.bodyFontPreference === "serif" ? "bg-purple-500 text-white" : "bg-slate-900 text-slate-400 hover:bg-slate-850"}`}
              >
                BODY Serif
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Page Grid & Margins layout */}
      <div className="bg-slate-950/40 p-4 border border-slate-800 rounded-xl space-y-4">
        <div className="flex items-center gap-2 text-slate-200 font-semibold text-xs uppercase tracking-wider border-b border-slate-850 pb-2">
          <Layout className="w-4 h-4 text-emerald-400" />
          <span>版式空间布局 (Spatial Proportions)</span>
        </div>

        {/* Margins densities */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">版面留白密度 (Padding Ratios)</label>
          <div className="grid grid-cols-3 gap-1.5">
            {["compact", "standard", "spacious"].map((density) => (
              <button
                key={density}
                onClick={() => updateProp("paddingDensity", density)}
                className={`py-2 text-[11px] rounded border transition-all capitalize font-medium ${
                  style.paddingDensity === density 
                  ? "bg-emerald-500/10 border-emerald-500 text-slate-200 shadow" 
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850"
                }`}
              >
                {density === "compact" && "紧凑型 (Dense)"}
                {density === "standard" && "标准型 (Regular)"}
                {density === "spacious" && "高雅型 (Editorial)"}
              </button>
            ))}
          </div>
        </div>

        {/* Accent Bar placement */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">侧边/顶端高亮色条 (Accent Line Bar)</label>
          <select
            value={style.accentBarPosition}
            onChange={(e) => updateProp("accentBarPosition", e.target.value)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-emerald-400 focus:outline-none"
          >
            <option value="left-border">👈 左边缘页宽装订条 (Left Core Bar)</option>
            <option value="top-page">☝️ 顶端行政天白封色条 (Top Cover band)</option>
            <option value="bottom-header">👇 页眉下沿强调横饰 (Header bottom line)</option>
            <option value="none">❌ 无装饰色条 (No decorative Bar)</option>
          </select>
        </div>

        {/* Header styling */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">页首页眉设计 (Header Layout)</label>
          <select
            value={style.headerStyle}
            onChange={(e) => updateProp("headerStyle", e.target.value)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-emerald-400 focus:outline-none"
          >
            <option value="line">画线型页眉 (Border Underline)</option>
            <option value="minimal">极简轻透型页眉 (Just spaced meta)</option>
            <option value="box">浅色背景色块页眉 (Shaded Panel Box)</option>
            <option value="none">不显示页眉 (Empty clean top)</option>
          </select>
        </div>

        {/* Footer styling */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">页尾页码设计 (Footer Layout)</label>
          <select
            value={style.footerStyle}
            onChange={(e) => updateProp("footerStyle", e.target.value)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-emerald-400 focus:outline-none"
          >
            <option value="page-only">只显示页数 (Page number only)</option>
            <option value="with-date">企业版权与日期声明 (Copyright + Page)</option>
            <option value="none">不显示页脚 (Minimal boundaryless)</option>
          </select>
        </div>

        {/* Divider styling */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">横向分栏线格调 (Section Separators)</label>
          <select
            value={style.dividerStyle}
            onChange={(e) => updateProp("dividerStyle", e.target.value)}
            className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 focus:border-emerald-400 focus:outline-none"
          >
            <option value="thick-accent">粗质强调色格律横线 (Thick accent color)</option>
            <option value="thin-gray">古典细致浅灰线 (Classic thin gray)</option>
            <option value="double">高典古典双实横线 (Dual-solid line)</option>
            <option value="dashed">工业级虚线分割线 (Dashed industrial)</option>
          </select>
        </div>
      </div>

      {/* Editorial inspiration custom metadata commentary */}
      <div className="bg-slate-950/40 p-4 border border-slate-800 rounded-xl space-y-2">
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1">
          <Settings className="w-4 h-4 text-orange-400" />
          <span>版面美学思考记事 (Editorial Notes)</span>
        </label>
        <textarea
          value={style.editorialFocus}
          onChange={(e) => updateProp("editorialFocus", e.target.value)}
          placeholder="写下关于您为什么要这样复刻布局的备忘，我们会在预览顶端提醒..."
          className="w-full text-xs bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2.5 min-h-[70px] focus:border-orange-400 focus:outline-none placeholder:text-slate-600 font-serif"
        />
      </div>

    </div>
  );
};
