import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { DocumentStyle, DocumentType } from "../types";
import { 
  FileText, 
  Printer, 
  Download, 
  Eye, 
  Layers, 
  FileCheck, 
  Sparkles,
  RefreshCw,
  Calendar,
  ShieldCheck,
  TrendingUp,
  Award
} from "lucide-react";

interface DocumentPreviewProps {
  style: DocumentStyle;
  markdown: string;
  documentType: DocumentType;
  title: string;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  style,
  markdown,
  documentType,
  title,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 2; // Simulated multi-page structure

  // Dynamically load Google Web Fonts for optimal typography replication
  useEffect(() => {
    const fontsToLoad = [style.fontSans, style.fontSerif].filter(Boolean);
    if (fontsToLoad.length === 0) return;

    const fontId = "dynamic-fonts-style-copier";
    let linkElement = document.getElementById(fontId) as HTMLLinkElement;

    if (!linkElement) {
      linkElement = document.createElement("link");
      linkElement.id = fontId;
      linkElement.rel = "stylesheet";
      document.head.appendChild(linkElement);
    }

    const fontQuery = fontsToLoad
      .map((font) => `family=${font.replace(/\s+/g, "+")}:wght@400;500;600;700`)
      .join("&");
    
    linkElement.href = `https://fonts.googleapis.com/css2?${fontQuery}&display=swap`;
  }, [style.fontSans, style.fontSerif]);

  // Inject font faces and variables directly into the document container
  const containerStyle = {
    "--doc-primary": style.primaryColor,
    "--doc-secondary": style.secondaryColor,
    "--doc-accent": style.accentColor,
    "--doc-bg": style.backgroundColor,
    "--doc-text": style.textColor,
    "--font-sans": style.fontSans ? `'${style.fontSans}', sans-serif` : "sans-serif",
    "--font-serif": style.fontSerif ? `'${style.fontSerif}', serif` : "serif",
    fontFamily: style.bodyFontPreference === "serif" ? "var(--font-serif)" : "var(--font-sans)",
  } as React.CSSProperties;

  // Compute spacing padding density classes
  const getPaddingClass = () => {
    switch (style.paddingDensity) {
      case "compact": return "p-6 md:p-8 space-y-4";
      case "spacious": return "p-10 md:p-14 space-y-8";
      default: return "p-8 md:p-11 space-y-6";
    }
  };

  // Render decorative header style
  const renderDocumentHeader = () => {
    if (style.headerStyle === "none") return null;

    const fontStyle = style.headingFontPreference === "serif" ? "font-serif" : "font-sans";

    return (
      <div 
        className={`w-full flex items-center justify-between pb-3 text-xs border-b border-gray-200 uppercase tracking-widest text-[var(--doc-primary)] opacity-85 ${fontStyle} mb-6`}
        style={{
          borderBottom: style.headerStyle === "line" ? `1.5px solid var(--doc-accent)` : "1px solid #E2E8F0",
          backgroundColor: style.headerStyle === "box" ? `${style.primaryColor}10` : "transparent",
          padding: style.headerStyle === "box" ? "10px 14px" : "0 0 12px 0",
          borderRadius: style.headerStyle === "box" ? "6px" : "0px"
        }}
      >
        <div className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-3.5 h-3.5" style={{ color: style.accentColor }} />
          <span>{documentType}</span>
        </div>
        <div className="font-semibold text-right max-w-[200px] md:max-w-[350px] truncate">
          {title}
        </div>
      </div>
    );
  };

  // Render decorative margin sidebar/top bar
  const renderAccentBar = () => {
    if (style.accentBarPosition === "left-border") {
      return (
        <div 
          className="absolute left-0 top-0 bottom-0 w-1.5 transition-colors duration-300" 
          style={{ backgroundColor: style.accentColor }}
        />
      );
    }
    if (style.accentBarPosition === "top-page") {
      return (
        <div 
          className="absolute left-0 right-0 top-0 h-2 transition-colors duration-300"
          style={{ backgroundColor: style.accentColor }}
        />
      );
    }
    return null;
  };

  // Render footer style
  const renderDocumentFooter = () => {
    if (style.footerStyle === "none") return null;

    const fontStyle = style.headingFontPreference === "serif" ? "font-serif" : style.headingFontPreference === "mono" ? "font-mono" : "font-sans";

    return (
      <div className={`mt-8 pt-4 border-t border-gray-150 flex justify-between items-center text-[10px] text-gray-400 select-none ${fontStyle}`}>
        <div>
          {style.footerStyle === "with-date" && (
            <span className="flex items-center gap-1 uppercase tracking-wide">
              <Calendar className="w-3 h-3" />
              文件制定：2026年Q2中期 · 版权归本集团所有
            </span>
          )}
        </div>
        <div className="font-semibold mr-1" style={{ color: style.primaryColor }}>
          第 {currentPage} 页 / 共 {totalPages} 页
        </div>
      </div>
    );
  };

  // Handle direct layout browser print
  const handlePrint = () => {
    window.print();
  };

  // Copy rendered template markup to clipboard
  const copyRawHTML = () => {
    const htmlContent = `
<!-- Document Replica CSS Variables -->
<style>
  :root {
    --primary: ${style.primaryColor};
    --secondary: ${style.secondaryColor};
    --accent: ${style.accentColor};
    --bg: ${style.backgroundColor};
    --text: ${style.textColor};
    --font-heading: ${style.headingFontPreference === "serif" ? style.fontSerif : style.fontSans};
    --font-body: ${style.bodyFontPreference === "serif" ? style.fontSerif : style.fontSans};
  }
  .replica-doc {
    background-color: var(--bg);
    color: var(--text);
    padding: 40px;
    border-radius: 12px;
    font-family: var(--font-body), sans-serif;
  }
  .replica-title {
    color: var(--primary);
    font-family: var(--font-heading), serif;
    font-size: 28px;
    border-bottom: 2px solid var(--accent);
    padding-bottom: 12px;
  }
</style>
    `;
    navigator.clipboard.writeText(htmlContent + "\n" + markdown);
    alert("🚀 CSS样式变量 与 Markdown 源码已复制到剪贴板！您可以在您的文档或代码中直接使用。");
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
      {/* Document Top Bar Configuration Control */}
      <div className="bg-slate-950/80 backdrop-blur-md px-6 py-4 border-b border-slate-800 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-900 rounded-lg text-amber-500 border border-slate-800/80">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              高清风格排版预览 A4 Canvas
              <span className="text-[10px] bg-slate-800 text-slate-400 font-normal px-2 py-0.5 rounded-full border border-slate-700/50">
                {style.themeName.split(" ")[0]}
              </span>
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              模拟企业印刷纸张及排版格局，支持打印输出。
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={copyRawHTML}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-lg transition-all"
            title="复制风格代码配置"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">复制样式配置</span>
          </button>
          
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-amber-950 bg-amber-400 hover:bg-amber-300 rounded-lg font-medium transition-all"
            title="打印或输出至 PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>导出 PDF</span>
          </button>
        </div>
      </div>

      {/* Embedded Style Critique Highlight */}
      {style.editorialFocus && (
        <div className="bg-gradient-to-r from-amber-950/40 to-slate-950/40 border-b border-amber-900/20 px-6 py-2.5 text-xs flex gap-2 items-center text-amber-300">
          <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
          <span className="font-medium italic text-[11px] truncate">
            排版灵感点评: {style.editorialFocus}
          </span>
        </div>
      )}

      {/* Pages Switcher Toolbar */}
      <div className="px-4 py-2 bg-slate-950/60 flex items-center justify-between border-b border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px]">PREVIEW PAGES:</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => setCurrentPage(1)}
              className={`px-2.5 py-1 rounded transition-all ${currentPage === 1 ? "bg-amber-400 text-slate-950 font-bold" : "bg-slate-900 text-slate-300 hover:bg-slate-800"}`}
            >
              Cover (封面封面)
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`px-2.5 py-1 rounded transition-all ${currentPage === 2 ? "bg-amber-400 text-slate-950 font-bold" : "bg-slate-900 text-slate-300 hover:bg-slate-800"}`}
            >
              Page 2 (主内容页)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
          <span>{style.fontSans}</span>
          {style.fontSerif && <span> / {style.fontSerif}</span>}
        </div>
      </div>

      {/* The Printable Page Canvas Scroll Area */}
      <div className="flex-1 overflow-auto p-6 md:p-8 flex justify-center items-start bg-slate-950/50 print:bg-white print:p-0">
        <div 
          id="printable-area"
          style={containerStyle}
          className={`relative w-full max-w-[800px] min-h-[1050px] bg-[var(--doc-bg)] text-[var(--doc-text)] rounded-xl shadow-2xl overflow-hidden group transition-all duration-300 print:shadow-none print:w-full print:min-h-0 print:rounded-none`}
        >
          {renderAccentBar()}
          
          <div className={getPaddingClass()}>
            {currentPage === 1 ? (
              // PAGE 1: COVER SLATE DESIGN
              <div className="h-full flex flex-col justify-between min-h-[900px] py-10 md:py-16">
                <div>
                  {renderDocumentHeader()}
                  
                  {/* Decorative Title Border Placement */}
                  <div className="mt-12 md:mt-20 space-y-4">
                    <span 
                      className="text-[11px] font-mono tracking-widest uppercase px-3 py-1 rounded border inline-block"
                      style={{ 
                        color: style.accentColor, 
                        borderColor: `${style.accentColor}30`,
                        backgroundColor: `${style.accentColor}08`
                      }}
                    >
                      {documentType || "STRATEGIC INITIATIVE"}
                    </span>

                    <h1 
                      className={`text-3xl md:text-5xl leading-tight font-bold tracking-tight mt-4`}
                      style={{ 
                        color: style.primaryColor,
                        fontFamily: style.headingFontPreference === "serif" ? "var(--font-serif)" : "var(--font-sans)"
                      }}
                    >
                      {title}
                    </h1>

                    <div 
                      className="w-24 h-1.5 rounded"
                      style={{ backgroundColor: style.accentColor }}
                    />
                  </div>
                </div>

                {/* Cover Middle Aesthetic Highlight */}
                <div className="my-12 md:my-16 space-y-4">
                  <p className="text-sm md:text-base leading-relaxed opacity-85 font-serif max-w-xl text-slate-700">
                    本报告旨在对当前的战略框架进行全面复刻，围绕精细的几何格调进行排版，提供严谨的页面重心，
                    以及高级行政级别的视觉张力。该配置由 Document Style Studio 生成。
                  </p>

                  {/* High Quality Styled Callout */}
                  <div 
                    className="p-4 md:p-5 border-l-4 rounded-r-lg space-y-1 bg-slate-500/5 mt-6"
                    style={{ 
                      borderColor: style.primaryColor,
                      backgroundColor: `${style.primaryColor}06`
                    }}
                  >
                    <span className="text-[11px] uppercase tracking-wider font-semibold font-mono" style={{ color: style.primaryColor }}>
                      💡 核心设计灵感点
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed font-serif">
                      通过精细对齐的 {style.fontSans} 与 {style.fontSerif} 的多重比率组合，
                      配合带有 {style.paddingDensity === "spacious" ? "富余天白" : "紧凑格律"} 的版心宽度，
                      传达出严谨的企业文稿质感。
                    </p>
                  </div>
                </div>

                {/* Bottom Metadata Block */}
                <div>
                  <div className="grid grid-cols-2 gap-4 md:gap-8 pt-8 border-t border-gray-200 text-xs font-mono">
                    <div>
                      <span className="text-gray-400 block pb-1">PREPARED BY</span>
                      <strong style={{ color: style.primaryColor }} className="text-sm uppercase tracking-wide">
                        战略决策研究委员会
                      </strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block pb-1">DOCUMENT REPLICA ID</span>
                      <span className="text-[11px] text-gray-500 font-semibold uppercase">
                        REP-2026-XLI-99
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 block pb-1">CLASSIFICATION SECURITY</span>
                      <span className="text-[11px] text-amber-600 font-bold tracking-wider">
                        SECRET // Confidential Enterprise Asset
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 block pb-1">PUBLICATION TIMELINE</span>
                      <span className="text-gray-600 font-semibold block">
                        2026年6月 · 第3次修订版
                      </span>
                    </div>
                  </div>

                  {renderDocumentFooter()}
                </div>
              </div>
            ) : (
              // PAGE 2: MAIN STRATEGIC CONTENT WITH TABLES AND MARKDOWN
              <div className="min-h-[900px] flex flex-col justify-between">
                <div>
                  {renderDocumentHeader()}

                  {/* Render Compiled Markdown with Dynamic Styling hooks */}
                  <div className="markdown-body text-sm md:text-base leading-relaxed space-y-6">
                    <ReactMarkdown
                      components={{
                        // Handle Heading Colors dynamically based on primary color
                        h1: ({ children }) => (
                          <h1 
                            className={`text-2xl font-bold border-b pb-2 mt-6 mb-4 font-sans tracking-tight`}
                            style={{ 
                              color: style.primaryColor, 
                              borderColor: `${style.accentColor}50`,
                              borderBottomWidth: style.dividerStyle === "thick-accent" ? "3px" : "1.5px"
                            }}
                          >
                            {children}
                          </h1>
                        ),
                        h2: ({ children }) => (
                          <h2 
                            className={`text-lg md:text-xl font-semibold mt-5 mb-3`}
                            style={{ 
                              color: style.secondaryColor,
                              fontFamily: style.headingFontPreference === "serif" ? "var(--font-serif)" : "var(--font-sans)"
                            }}
                          >
                            {children}
                          </h2>
                        ),
                        h3: ({ children }) => (
                          <h3 
                            className="text-base font-semibold mt-4 mb-2 tracking-tight" 
                            style={{ color: style.accentColor }}
                          >
                            {children}
                          </h3>
                        ),
                        p: ({ children }) => (
                          <p className="opacity-90 leading-relaxed font-serif text-[13.5px] md:text-[15px] space-y-2 text-justify mb-4">
                            {children}
                          </p>
                        ),
                        li: ({ children }) => (
                          <li className="list-disc ml-6 pl-1 text-[13.5px] md:text-sm font-serif opacity-90 my-1">
                            {children}
                          </li>
                        ),
                        hr: () => (
                          <hr 
                            className="my-5"
                            style={{
                              borderColor: `${style.accentColor}30`,
                              borderTopWidth: style.dividerStyle === "double" ? "4.5px" : "1px",
                              borderStyle: style.dividerStyle === "dashed" ? "dashed" : style.dividerStyle === "double" ? "double" : "solid"
                            }}
                          />
                        ),
                        // Wrap Table in printable styled frame
                        table: ({ children }) => (
                          <div className="overflow-x-auto my-6 border border-slate-200/80 rounded-lg shadow-sm">
                            <table className="w-full text-left border-collapse text-xs md:text-[13px]">
                              {children}
                            </table>
                          </div>
                        ),
                        thead: ({ children }) => (
                          <thead 
                            className="text-[11px] font-semibold text-white uppercase tracking-wider"
                            style={{ backgroundColor: style.primaryColor }}
                          >
                            {children}
                          </thead>
                        ),
                        tr: ({ children }) => (
                          <tr className="border-b border-gray-200 hover:bg-slate-100/50 transition-colors">
                            {children}
                          </tr>
                        ),
                        th: ({ children }) => (
                          <th className="px-4 py-2.5 font-sans font-semibold">
                            {children}
                          </th>
                        ),
                        td: ({ children }) => (
                          <td className="px-4 py-2.5 font-serif opacity-95">
                            {children}
                          </td>
                        ),
                        // Format custom styled Blockquote callouts
                        blockquote: ({ children }) => (
                          <div 
                            className="p-4 border-l-4 rounded-r-lg my-4 space-y-1 pl-5"
                            style={{ 
                              borderColor: style.accentColor,
                              backgroundColor: `${style.accentColor}06`
                            }}
                          >
                            <div className="text-xs uppercase tracking-wider font-semibold font-mono" style={{ color: style.secondaryColor }}>
                              注意及指示 (Important Guideline)
                            </div>
                            <div className="text-xs italic leading-relaxed text-slate-800">
                              {children}
                            </div>
                          </div>
                        )
                      }}
                    >
                      {markdown}
                    </ReactMarkdown>
                  </div>
                </div>

                {renderDocumentFooter()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
