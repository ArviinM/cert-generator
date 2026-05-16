export default function BatchList({ batch, activeIdx, setActiveIdx }) {
  if (!batch || batch.length === 0) {
    return (
      <div className="batch-list batch-list--empty">
        No graduates loaded yet. Paste names and click <strong>Load Names</strong>.
      </div>
    );
  }

  return (
    <ul className="batch-list">
      {batch.map((g, i) => (
        <li key={`${g.name}-${i}`}>
          <button
            type="button"
            className={`batch-list__item ${i === activeIdx ? 'is-active' : ''}`}
            onClick={() => setActiveIdx(i)}
          >
            <span className="batch-list__name">{g.name}</span>
            <span className="batch-list__level">{g.level}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
