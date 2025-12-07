import React, { useState, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import { DEFAULT_CODE } from './constants';
import { prepareDomForPdf, generateFilename, captureAndSavePdf } from './services/pdfService';
import { Download, FileImage, FileText, Loader2, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
    const [htmlCode, setHtmlCode] = useState<string>(DEFAULT_CODE);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [statusText, setStatusText] = useState<string>('');
    const iframeRef = useRef<HTMLIFrameElement | null>(null);

    // Track iframe load to ensure we can access it
    const handleIframeLoad = useCallback((iframe: HTMLIFrameElement) => {
        iframeRef.current = iframe;
    }, []);

    const handleReset = () => {
        if (confirm("是否重置为默认模板？您的更改将会丢失。")) {
            setHtmlCode(DEFAULT_CODE);
        }
    };

    /**
     * CORE LOGIC: High-Fidelity PDF Generation
     * Uses html2canvas -> jsPDF manually for maximum visual fidelity.
     */
    const generatePDF = async () => {
        if (!iframeRef.current || !iframeRef.current.contentWindow) {
            alert("预览框尚未就绪");
            return;
        }

        setIsGenerating(true);
        setStatusText('正在准备布局...');

        const iframeWin = iframeRef.current.contentWindow;
        const iframeDoc = iframeWin.document;
        const body = iframeDoc.body;

        try {
            // Step 1: Prepare DOM (Expand Tabs, flatten accordion, hide buttons)
            prepareDomForPdf(iframeDoc);

            // Step 2: Wait for layout and animations to settle
            // This is critical for Chart.js to resize and render in the expanded container
            setStatusText('正在渲染高清图表...');
            await new Promise(resolve => setTimeout(resolve, 2000)); 

            // Step 3: Capture and Save
            const filename = generateFilename(iframeDoc);
            
            setStatusText('正在生成 PDF...');
            await captureAndSavePdf(body, filename);
            
            setStatusText('完成！');
        } catch (error) {
            console.error("PDF Generation Error:", error);
            alert("生成 PDF 失败，请查看控制台报错。\n请确保内容没有跨域图片(CORS)限制。");
        } finally {
            // Restore original state by re-rendering the HTML
            setStatusText('正在恢复预览...');
            iframeDoc.open();
            iframeDoc.write(htmlCode);
            iframeDoc.close();
            
            setTimeout(() => {
                setIsGenerating(false);
                setStatusText('');
            }, 500);
        }
    };

    // Kept as alias for generatePDF since our new PDF method produces a "Long Image PDF"
    // which effectively serves both purposes (Image/PDF).
    const generateImage = async () => {
         generatePDF();
    };

    return (
        <div className="flex flex-col h-screen w-screen overflow-hidden text-slate-200">
            {/* Header / Toolbar */}
            <header className="h-16 bg-[#0f172a] border-b border-slate-700 flex items-center justify-between px-6 z-10 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <FileText className="text-white w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg tracking-tight">HTML 转 PDF 神器</h1>
                        <p className="text-xs text-slate-500 hidden md:block">支持 Chart.js、Tailwind CSS 及动态内容展开的高保真转换</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                     <button 
                        onClick={handleReset}
                        className="p-2 text-slate-400 hover:text-white transition-colors"
                        title="重置代码"
                        disabled={isGenerating}
                    >
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <div className="h-6 w-px bg-slate-700 mx-1" />
                    
                    {/* Both buttons now trigger the high-fidelity engine */}
                    <button 
                        onClick={generateImage}
                        disabled={isGenerating}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-md border border-slate-700 transition-all"
                    >
                        {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileImage className="w-4 h-4" />}
                        下载长图 PDF
                    </button>

                    <button 
                        onClick={generatePDF}
                        disabled={isGenerating}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-md shadow-lg shadow-blue-900/20 transition-all transform active:scale-95"
                    >
                        {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        下载 PDF (高保真)
                    </button>
                </div>
            </header>

            {/* Main Workspace */}
            <main className="flex-1 flex overflow-hidden relative">
                {/* Overlay for loading state */}
                {isGenerating && (
                    <div className="absolute inset-0 z-50 bg-[#0f172a]/90 backdrop-blur-sm flex flex-col items-center justify-center">
                        <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
                        <h3 className="text-xl font-semibold text-white">{statusText}</h3>
                        <p className="text-slate-400 mt-2 text-sm">正在使用 Canvas 引擎进行像素级捕获...</p>
                    </div>
                )}

                {/* Left Panel: Code Editor */}
                <div className="w-1/3 min-w-[300px] h-full flex flex-col">
                    <Editor value={htmlCode} onChange={setHtmlCode} />
                </div>

                {/* Right Panel: Preview */}
                <div className="w-2/3 h-full bg-slate-800 relative">
                     <Preview html={htmlCode} onLoad={handleIframeLoad} />
                </div>
            </main>
        </div>
    );
};

export default App;