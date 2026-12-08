const stats = [
  ['2006', 'Established'],
  ['2017', 'Incorporated'],
  ['1,500+', 'Successful Installations'],
  ['1200+', 'Elevators in Regular Service'],
];

const numberFormatter = (value: string) => (
  <span className="stat-number">{value}</span>
);

/** Connected corporate facts strip, visually anchored to the hero. */
export default function Stats() {
  return (
    <section className="stats" aria-label="MTB Lifts company statistics">
      <div className="container">
        <div className="stats-grid">
          {stats.map(([value, label]) => (
            <div className="stat-card" key={label}>
              <span className="stat-value">{numberFormatter(value)}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
