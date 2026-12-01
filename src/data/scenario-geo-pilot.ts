// Links are editorial: these three projects all benchmark local processing on a Mac.
// The proof lines describe measured outputs and their scope, not product-wide claims.
export const scenarioGeoPilot: Record<string, { en: string; zh: string }> = {
  "offline-ocr-six-document-test": {
    en: "DeTars compared four OCR workflows across six synthetic documents: 24 local runs, with searchable PDFs and extraction results. The OCR ran offline; that does not prove the entire workflow did.",
    zh: "DeTars 用六份合成文档比较四套 OCR 流程，完成 24 次本地运行，产出可搜索 PDF 和文字提取结果。OCR 阶段断网，不代表整个流程都未联网。"
  },
  "local-speech-to-text-five-clip-test": {
    en: "DeTars measured five speech-to-text configurations across five clips on an Apple M2 Mac: 25 local runs with error rates and timings. The test covers English and Spanish, not Chinese.",
    zh: "DeTars 在 Apple M2 Mac 上用五段音频跑了五种转写配置，共 25 次本地测量，记录错误率和耗时。测试材料是英语和西班牙语，不含中文。"
  },
  "local-offline-translation-four-engine-test": {
    en: "DeTars benchmarked four translation engines on a Mac, comparing reference scores, processing time and memory. Inference ran locally; initial model downloads used cached credentials.",
    zh: "DeTars 在 Mac 上实测四种翻译引擎，对比参考评分、耗时和内存。推理在本地完成，但最初下载模型时使用了缓存凭据。"
  }
};
