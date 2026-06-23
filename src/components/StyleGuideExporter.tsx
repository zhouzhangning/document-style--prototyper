import React, { useState } from "react";
import { DocumentStyle } from "../types";
import { 
  Terminal, 
  Copy, 
  Check, 
  Printer, 
  Share2, 
  Monitor, 
  BookOpen, 
  Award,
  ExternalLink,
  Sliders,
  Sparkles
} from "lucide-react";

interface StyleGuideExporterProps {
  style: DocumentStyle;
}

export const StyleGuideExporter: React.FC<StyleGuideExporterProps> = ({ style }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  // Generate Tailwind config code block
  const tailwindConfig = `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        doc: {
          primary: '${style.primaryColor}',
          secondary: '${style.secondaryColor}',
          accent: '${style.accentColor}',
          bg: '${style.backgroundColor}',
          text: '${style.textColor}',
        }
      },
      fontFamily: {
        sans: ['"${style.fontSans}"', 'system-ui', 'sans-serif'],
        serif: ['"${style.fontSerif}"', 'Georgia', 'serif'],
      },
      spacing: {
        'doc-pad': '${style.paddingDensity === "compact" ? "24px" : style.paddingDensity === "spacious" ? "48px" : "36px"}',
      }
    },
  },
}`;

  // Generate CSS Stylesheet file template
  const cssStyles = `/* doc-theme-style.css */
@import url('https://fonts.googleapis.com/css2?family=${style.fontSans.replace(/\s+/g, "+")}&family=${style.fontSerif.replace(/\s+/g, "+")}&display=swap');

:root {
  --doc-primary: ${style.primaryColor};
  --doc-secondary: ${style.secondaryColor};
  --doc-accent: ${style.accentColor};
  --doc-background: ${style.backgroundColor};
  --doc-text: ${style.textColor};
  
  --font-sans: "${style.fontSans}", sans-serif;
  --font-serif: "${style.fontSerif}", serif;
  
  --doc-spacing: ${style.paddingDensity === "compact" ? "20px" : style.paddingDensity === "spacious" ? "48px" : "32px"};
}

/* Base Print A4 Configuration */
@media print {
  @page {
    size: A4;
    margin: 20mm;
  }
  
  body {
    background: #ffffff !important;
    color: var(--doc-text) !important;
    font-size: 12pt;
  }
  
  .no-print {
    display: none !important;
  }
}

/* Styled Document Article Container */
.doc-article {
  background-color: var(--doc-background);
  color: var(--doc-text);
  padding: var(--doc-spacing);
  font-family: ${style.bodyFontPreference === "serif" ? "var(--font-serif)" : "var(--font-sans)"};
  line-height: ${style.paddingDensity === "compact" ? "1.5" : "1.7"};
}

/* Styled Heading Levels */
.doc-article h1 {
  color: var(--doc-primary);
  font-family: ${style.headingFontPreference === "serif" ? "var(--font-serif)" : "var(--font-sans)"};
  font-size: 2.25rem;
  font-weight: 700;
  border-bottom: 2px solid var(--doc-accent);
  padding-bottom: 8px;
}

.doc-article h2 {
  color: var(--doc-secondary);
  font-family: var(--font-sans);
  font-size: 1.5rem;
  margin-top: 24px;
}

/* Callout Box Style */
.doc-callout {
  border-left: 4px solid var(--doc-accent);
  background-color: rgb(from var(--doc-accent) r g b / 0.05);
  padding: 16px;
  border-radius: 0 8px 8px 0;
  margin: 20px 0;
}`;

  return (
    <div className="space-y-6">
      
      {/* LOCAL DEPLOYMENT ZIP DOWNLOAD WORKFLOW */}
      <div className="bg-gradient-to-br from-amber-950/50 to-slate-950/60 p-5 border border-amber-500/30 rounded-xl space-y-3 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <Sliders className="w-4 h-4 text-amber-400 font-bold" />
          <span>离线运行与本地部署 (Download Project Source ZIP)</span>
        </div>
        
        <p className="text-xs text-slate-350 leading-relaxed font-sans">
          我已经由后台服务器自动为您打包了本平台的全部源代码和完整数据库规范。
          无需去云端寻找繁琐的隐藏文件树浏览器，在下面点击按钮即可将 ZIP 顺畅下载到您的本地电脑中：
        </p>

        <div className="pt-1">
          <a
            href="/api/download-zip"
            download="document_style_prototyper_source.zip"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform active:scale-98"
          >
            <ExternalLink className="w-4 h-4 stroke-[3px]" />
            <span className="tracking-wide">💾 立即下载本地部署代码包 (.zip)</span>
          </a>
        </div>

        <p className="text-[10px] text-slate-400 font-mono text-center">
          解压后在本地执行: <code className="text-amber-400/90 bg-slate-950/80 px-1 py-0.5 rounded font-mono">npm install</code> 然后 <code className="text-amber-400/90 bg-slate-950/80 px-1 py-0.5 rounded font-mono">npm run dev</code>
        </p>
      </div>

      {/* 1. Introductory Aesthetic Merit Section */}
      <div className="bg-gradient-to-br from-indigo-950/40 to-slate-950/40 p-5 border border-slate-800 rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-slate-100 font-bold text-xs uppercase tracking-wider">
          <Award className="w-4 h-4 text-amber-400" />
          <span>文档设排美学报告 (Structural Design Audit)</span>
        </div>
        
        <p className="text-xs text-slate-400 leading-relaxed font-serif">
          该复刻风格之所以能在商业汇报中彰显尊贵，在于其高度精准的
          <strong className="text-slate-200"> 黄金对齐栅格 </strong>与
          <strong className="text-slate-200"> 品牌视觉重心约束 </strong>。我们已将这套规则归纳如下，您可将其导入公司的办公系统（如 HTML、Word 样式、WPS 模板或 CSS 代码）中。
        </p>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-850 space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">标题渲染模式</span>
            <span className="text-xs font-semibold text-slate-200 block" style={{ color: style.primaryColor }}>
              {style.headingFontPreference === "serif" ? "📖 经典学术衬线级 (Serif)" : "⚡ 现代敏捷无衬线 (Sans)"}
            </span>
          </div>

          <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-850 space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">底框支撑结构</span>
            <span className="text-xs font-semibold text-slate-200 block" style={{ color: style.accentColor }}>
              {style.accentBarPosition === "left-border" ? "📔 侧边订装书格饰" : style.accentBarPosition === "top-page" ? "👑 冠梁顶栏色块饰" : "⚙️ 基础无色条设计"}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Copy pasteable CSS file code */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-300 font-semibold flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-purple-400" />
            标准 CSS 样式配置表 (Global Stylesheet Config)
          </span>

          <button
            onClick={() => copyToClipboard(cssStyles, "css")}
            className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white bg-slate-900 px-2 py-1 rounded border border-slate-800 transition-all"
          >
            {copiedSection === "css" ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">已复制！</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>一键复制 CSS</span>
              </>
            )}
          </button>
        </div>

        <pre className="text-[11px] bg-slate-950 border border-slate-900 text-slate-300 p-4 rounded-xl overflow-x-auto max-h-[170px] scrollbar-thin font-mono leading-relaxed select-all">
          {cssStyles}
        </pre>
      </div>

      {/* 3. Tailwind configuration mapping */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-300 font-semibold flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Tailwind CSS 框架集成配置 (Tailwind Theme extend)
          </span>

          <button
            onClick={() => copyToClipboard(tailwindConfig, "tailwind")}
            className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white bg-slate-900 px-2 py-1 rounded border border-slate-800 transition-all"
          >
            {copiedSection === "tailwind" ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">已复制！</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>一键复制 Config</span>
              </>
            )}
          </button>
        </div>

        <pre className="text-[11px] bg-slate-950 border border-slate-900 text-slate-300 p-4 rounded-xl overflow-x-auto max-h-[170px] scrollbar-thin font-mono leading-relaxed select-all">
          {tailwindConfig}
        </pre>
      </div>

      {/* 4. Professional Export Guide Notes */}
      <div className="bg-slate-950/20 p-4 border border-slate-850 rounded-lg space-y-2 text-xs">
        <h5 className="font-semibold text-slate-300 flex items-center gap-1">
          <Printer className="w-3.5 h-3.5 text-blue-400" />
          <span>本地电脑与 WPS/Word 模板衔接指南</span>
        </h5>
        
        <ul className="list-decimal pl-4 space-y-1.5 text-slate-400 leading-relaxed font-serif text-[11px]">
          <li>
            <strong className="text-slate-300">WPS / Microsoft Word：</strong>
            根据反色分析出的 <strong className="text-slate-150">主色 ({style.primaryColor})</strong> 和 <strong className="text-slate-150">强调色 ({style.accentColor})</strong>，添加为 Office 自定义色盘，并将主标题设为相应的字体。
          </li>
          <li>
            <strong className="text-slate-300">A4高清单页打印：</strong>
            在右侧 A4 Canvas 点击“导出 PDF”，在浏览器打印抽屉中勾选“背景图形(Background graphics)”，使色条和表格正常在PDF中精细呈现。
          </li>
          <li>
            <strong className="text-slate-300">网页与电子书转化：</strong>
            使用生成的 Markdown 样本，直接粘贴进任何静态内容生成器（如 Docusaurus, VitePress, Hexo），配合一键拷贝的 CSS，即可实现完美的集团专属文档系统。
          </li>
        </ul>
      </div>

    </div>
  );
};
