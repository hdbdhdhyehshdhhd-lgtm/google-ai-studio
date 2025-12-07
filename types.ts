export interface HTML2PDFOptions {
  margin: number | number[];
  filename: string;
  image: { type: string; quality: number };
  html2canvas: { scale: number; useCORS: boolean; logging: boolean };
  jsPDF: { unit: string; format: string | number[]; orientation: string };
  pagebreak: { mode: string[]; avoid: string[] };
}

export interface ConverterState {
  isGenerating: boolean;
  statusMessage: string;
}

declare global {
  interface Window {
    html2canvas: (element: HTMLElement, options?: any) => Promise<HTMLCanvasElement>;
    jspdf: {
      jsPDF: new (options?: any) => any;
    };
    html2pdf: () => {
      set: (options: HTML2PDFOptions) => any;
      from: (element: HTMLElement) => any;
      save: () => Promise<void>;
    };
  }
}