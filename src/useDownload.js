import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CERT_W = 1200;
const CERT_H = 848;

async function captureCanvas(certRef, scaleRef, captureScale = 2) {
  await document.fonts.ready;

  const wrapper = scaleRef?.current ?? null;
  const previousTransform = wrapper ? wrapper.style.transform : '';
  const previousWidth = wrapper ? wrapper.style.width : '';
  const previousHeight = wrapper ? wrapper.style.height : '';
  if (wrapper) {
    wrapper.style.transform = 'scale(1)';
    wrapper.style.width = `${CERT_W}px`;
    wrapper.style.height = `${CERT_H}px`;
  }

  try {
    return await html2canvas(certRef.current, {
      backgroundColor: null,
      scale: captureScale,
      useCORS: true,
      allowTaint: true,
      logging: false,
      width: CERT_W,
      height: CERT_H,
      windowWidth: CERT_W,
      windowHeight: CERT_H,
    });
  } finally {
    if (wrapper) {
      wrapper.style.transform = previousTransform;
      wrapper.style.width = previousWidth;
      wrapper.style.height = previousHeight;
    }
  }
}

export function useDownload(certRef, scaleRef) {
  async function downloadPng(filename) {
    const canvas = await captureCanvas(certRef, scaleRef, 2);
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async function downloadPdf(filename) {
    const canvas = await captureCanvas(certRef, scaleRef, 3);
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const img = canvas.toDataURL('image/jpeg', 0.92);
    pdf.addImage(img, 'JPEG', 0, 0, 297, 210, undefined, 'FAST');
    pdf.save(filename);
  }

  async function downloadBatchPdf(batch, themeId, advanceTo, filename) {
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    for (let i = 0; i < batch.length; i++) {
      advanceTo(i);
      await new Promise((r) => setTimeout(r, 350));
      const canvas = await captureCanvas(certRef, scaleRef, 3);
      const img = canvas.toDataURL('image/jpeg', 0.92);
      if (i > 0) pdf.addPage('a4', 'landscape');
      pdf.addImage(img, 'JPEG', 0, 0, 297, 210, undefined, 'FAST');
    }
    pdf.save(filename);
  }

  return { downloadPng, downloadPdf, downloadBatchPdf };
}

export function sanitizeFilename(name) {
  return (name || 'graduate').replace(/[^a-z0-9]/gi, '_');
}
