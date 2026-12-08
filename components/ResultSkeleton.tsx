import { STAT_NAMES } from "@/lib/reading";

/** Карточка в состоянии «подбираем»: показывается, пока сервер рендерит результат. */
export default function ResultSkeleton() {
  return (
    <section className="card" aria-busy="true" aria-label="Результат">
      <div className="panel busy" style={{ backgroundColor: "#C4B5FF" }}>
        <p className="status rolling">Подбираем котика…</p>
      </div>
      <p className="credit">
        <span>{" "}</span>
        <b>Powered by GIPHY</b>
      </p>
      <h2 className="who">Секунду…</h2>
      <div className="stats">
        {STAT_NAMES.map((label) => (
          <div className="stat" key={label}>
            <span>{label}</span>
            <div className="bar">
              <i style={{ width: 0 }} />
            </div>
            <output>··</output>
          </div>
        ))}
      </div>
    </section>
  );
}
