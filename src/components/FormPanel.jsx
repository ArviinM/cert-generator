import { useState } from 'react';

function PillSwitch({ value, onChange, options }) {
  return (
    <div className="pill-switch" role="tablist">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={value === opt.value}
          className={`pill-switch__opt ${value === opt.value ? 'is-active' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function FormPanel({
  mode,
  setMode,
  themeId,
  setThemeId,
  name,
  setName,
  level,
  setLevel,
  year,
  setYear,
  verseRef,
  setVerseRef,
  verseText,
  setVerseText,
  recognitionText,
  setRecognitionText,
  presentedDate,
  setPresentedDate,
  pastorName,
  setPastorName,
  pastorTitle,
  setPastorTitle,
  batch,
  setBatch,
  activeIdx,
  setActiveIdx,
  onDownloadPng,
  onDownloadPdf,
  onDownloadAllPng,
  onDownloadAllPdf,
  isBusy,
  progress,
}) {
  const [rawBatch, setRawBatch] = useState('');

  function handleLoad() {
    const parsed = rawBatch
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [n, l] = line.split('|').map((s) => (s || '').trim());
        return { name: n || 'Graduate', level: l || level };
      });
    setBatch(parsed);
    setActiveIdx(0);
  }

  return (
    <aside className="form-panel">
      <header className="form-panel__head">
        <h1>Cert Generator</h1>
        <p className="form-panel__sub">Salute to the Graduates 2026</p>
      </header>

      <div className="form-row">
        <label className="form-label">Theme</label>
        <PillSwitch
          value={themeId}
          onChange={setThemeId}
          options={[
            { value: 'dark', label: 'Dark' },
            { value: 'light', label: 'Light' },
          ]}
        />
      </div>

      <div className="form-row">
        <label className="form-label">Mode</label>
        <PillSwitch
          value={mode}
          onChange={setMode}
          options={[
            { value: 'single', label: 'Single' },
            { value: 'batch', label: 'Batch' },
          ]}
        />
      </div>

      {mode === 'single' ? (
        <>
          <div className="form-row">
            <label className="form-label" htmlFor="name">Graduate name</label>
            <input
              id="name"
              className="form-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Juan Dela Cruz"
            />
          </div>
          <div className="form-row">
            <label className="form-label" htmlFor="level">Level / Program</label>
            <input
              id="level"
              className="form-input"
              type="text"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              placeholder="Senior High School"
            />
          </div>
        </>
      ) : (
        <>
          <div className="form-row">
            <label className="form-label" htmlFor="batch">
              Paste graduates — one per line, <code>Name | Level</code>
            </label>
            <textarea
              id="batch"
              className="form-textarea"
              rows={8}
              value={rawBatch}
              onChange={(e) => setRawBatch(e.target.value)}
              placeholder={'Juan Dela Cruz | Kinder\nMaria Santos | Elementary'}
            />
            <button type="button" className="btn btn--ghost" onClick={handleLoad}>
              Load Names ({rawBatch.split('\n').filter((l) => l.trim()).length})
            </button>
          </div>
          <div className="form-row">
            <label className="form-label" htmlFor="default-level">Default level (when not specified)</label>
            <input
              id="default-level"
              className="form-input"
              type="text"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            />
          </div>
        </>
      )}

      <div className="form-row">
        <label className="form-label" htmlFor="year">Year</label>
        <input
          id="year"
          className="form-input"
          type="text"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="verseRef">Verse reference</label>
        <input
          id="verseRef"
          className="form-input"
          type="text"
          value={verseRef}
          onChange={(e) => setVerseRef(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="verseText">Verse text</label>
        <textarea
          id="verseText"
          className="form-textarea"
          rows={3}
          value={verseText}
          onChange={(e) => setVerseText(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="recognitionText">Recognition text</label>
        <textarea
          id="recognitionText"
          className="form-textarea"
          rows={3}
          value={recognitionText}
          onChange={(e) => setRecognitionText(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="presentedDate">Presentation date</label>
        <input
          id="presentedDate"
          className="form-input"
          type="date"
          value={presentedDate}
          onChange={(e) => setPresentedDate(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="pastorName">Pastor name</label>
        <input
          id="pastorName"
          className="form-input"
          type="text"
          value={pastorName}
          onChange={(e) => setPastorName(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="pastorTitle">Pastor title</label>
        <input
          id="pastorTitle"
          className="form-input"
          type="text"
          value={pastorTitle}
          onChange={(e) => setPastorTitle(e.target.value)}
        />
      </div>

      <div className="form-actions">
        {mode === 'batch' ? (
          <>
            <button
              type="button"
              className="btn btn--primary"
              onClick={onDownloadAllPdf}
              disabled={isBusy || batch.length === 0}
              title="One A4 multi-page PDF — easiest to print"
            >
              {isBusy && progress
                ? `PDF ${progress.current}/${progress.total}…`
                : `Download PDF (All — ${batch.length})`}
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onDownloadAllPng}
              disabled={isBusy || batch.length === 0}
            >
              {isBusy && progress
                ? `PNG ${progress.current}/${progress.total}…`
                : `Download PNGs (${batch.length})`}
            </button>
            <div className="form-actions__row">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={onDownloadPdf}
                disabled={isBusy}
              >
                Current as PDF
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={onDownloadPng}
                disabled={isBusy}
              >
                Current as PNG
              </button>
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn btn--primary"
              onClick={onDownloadPdf}
              disabled={isBusy}
              title="A4 landscape — ready to print"
            >
              {isBusy ? 'Working…' : 'Download PDF (A4)'}
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onDownloadPng}
              disabled={isBusy}
            >
              {isBusy ? 'Working…' : 'Download PNG'}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
