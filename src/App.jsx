import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Certificate from './components/Certificate.jsx';
import FormPanel from './components/FormPanel.jsx';
import BatchList from './components/BatchList.jsx';
import { themes } from './themes.js';
import { useDownload, sanitizeFilename } from './useDownload.js';

const CERT_W = 1200;
const CERT_H = 848;

export default function App() {
  const [mode, setMode] = useState('single');
  const [themeId, setThemeId] = useState('dark');
  const [name, setName] = useState('Juan Dela Cruz');
  const [level, setLevel] = useState('Senior High School');
  const [year, setYear] = useState('2026');
  const [verseRef, setVerseRef] = useState('Jeremiah 29:11');
  const [verseText, setVerseText] = useState(
    '"For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, plans to give you hope and a future."'
  );
  const [recognitionText, setRecognitionText] = useState(
    'In recognition of faithful diligence and honest hard work shown in your studies throughout the school year — celebrated with prayer and joy by The Potters House Christian Fellowship Church.'
  );
  const [presentedDate, setPresentedDate] = useState(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  });
  const [pastorName, setPastorName] = useState('Pastor Peping Fajarda');
  const [pastorTitle, setPastorTitle] = useState('Church Pastor');
  const [batch, setBatch] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isBusy, setIsBusy] = useState(false);
  const [progress, setProgress] = useState(null); // { current, total } | null

  const stageRef = useRef(null);
  const scaleRef = useRef(null);
  const certRef = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const styles = getComputedStyle(el);
      const padX = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
      const padY = (parseFloat(styles.paddingTop) || 0) + (parseFloat(styles.paddingBottom) || 0);
      const w = Math.max(0, el.clientWidth - padX);
      const h = Math.max(0, el.clientHeight - padY);
      const s = Math.min(w / CERT_W, h / CERT_H, 1);
      setScale(s > 0 ? s : 1);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const theme = themes[themeId];

  const previewName = mode === 'batch' && batch[activeIdx] ? batch[activeIdx].name : name;
  const previewLevel = mode === 'batch' && batch[activeIdx] ? batch[activeIdx].level : level;

  const { downloadPng, downloadPdf, downloadBatchPdf } = useDownload(certRef, scaleRef);

  function currentTarget() {
    return mode === 'batch' && batch[activeIdx] ? batch[activeIdx] : { name, level };
  }

  async function handleDownloadPng() {
    if (isBusy) return;
    setIsBusy(true);
    try {
      const target = currentTarget();
      await downloadPng(`${sanitizeFilename(target.name)}_${themeId}.png`);
    } finally {
      setIsBusy(false);
    }
  }

  async function handleDownloadPdf() {
    if (isBusy) return;
    setIsBusy(true);
    try {
      const target = currentTarget();
      await downloadPdf(`${sanitizeFilename(target.name)}_${themeId}.pdf`);
    } finally {
      setIsBusy(false);
    }
  }

  async function handleDownloadAllPdf() {
    if (isBusy || batch.length === 0) return;
    setIsBusy(true);
    setProgress({ current: 0, total: batch.length });
    try {
      await downloadBatchPdf(
        batch,
        themeId,
        (i) => {
          setActiveIdx(i);
          setProgress({ current: i + 1, total: batch.length });
        },
        `graduates-${year}-${themeId}.pdf`
      );
    } finally {
      setIsBusy(false);
      setProgress(null);
    }
  }

  async function handleDownloadAllPng() {
    if (isBusy || batch.length === 0) return;
    setIsBusy(true);
    setProgress({ current: 0, total: batch.length });
    try {
      for (let i = 0; i < batch.length; i++) {
        setActiveIdx(i);
        setProgress({ current: i + 1, total: batch.length });
        await new Promise((r) => setTimeout(r, 350));
        await downloadPng(`${sanitizeFilename(batch[i].name)}_${themeId}.png`);
      }
    } finally {
      setIsBusy(false);
      setProgress(null);
    }
  }

  useEffect(() => {
    if (mode === 'batch' && activeIdx >= batch.length) {
      setActiveIdx(0);
    }
  }, [mode, batch.length, activeIdx]);

  return (
    <div className={`app app--${themeId}`}>
      <FormPanel
        mode={mode}
        setMode={setMode}
        themeId={themeId}
        setThemeId={setThemeId}
        name={name}
        setName={setName}
        level={level}
        setLevel={setLevel}
        year={year}
        setYear={setYear}
        verseRef={verseRef}
        setVerseRef={setVerseRef}
        verseText={verseText}
        setVerseText={setVerseText}
        recognitionText={recognitionText}
        setRecognitionText={setRecognitionText}
        presentedDate={presentedDate}
        setPresentedDate={setPresentedDate}
        pastorName={pastorName}
        setPastorName={setPastorName}
        pastorTitle={pastorTitle}
        setPastorTitle={setPastorTitle}
        batch={batch}
        setBatch={setBatch}
        activeIdx={activeIdx}
        setActiveIdx={setActiveIdx}
        onDownloadPng={handleDownloadPng}
        onDownloadPdf={handleDownloadPdf}
        onDownloadAllPng={handleDownloadAllPng}
        onDownloadAllPdf={handleDownloadAllPdf}
        isBusy={isBusy}
        progress={progress}
      />

      <main className="preview">
        {mode === 'batch' ? (
          <div className="preview__batch">
            <BatchList batch={batch} activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
          </div>
        ) : null}

        <div ref={stageRef} className="preview__stage">
          <div
            ref={scaleRef}
            className="cert-scale"
            style={{
              transform: `scale(${scale})`,
              width: `${CERT_W * scale}px`,
              height: `${CERT_H * scale}px`,
            }}
          >
            <Certificate
              ref={certRef}
              theme={theme}
              name={previewName}
              level={previewLevel}
              year={year}
              verseRef={verseRef}
              verseText={verseText}
              recognitionText={recognitionText}
              presentedDate={presentedDate}
              pastorName={pastorName}
              pastorTitle={pastorTitle}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
