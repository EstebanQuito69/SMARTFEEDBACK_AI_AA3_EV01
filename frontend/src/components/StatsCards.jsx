function StatsCards({ stats }) {
  const cards = [
    { title: "Total", value: stats.total },
    { title: "Positivos", value: stats.positive },
    { title: "Negativos", value: stats.negative },
    { title: "Neutrales", value: stats.neutral }
  ];

  return (
    <section className="stats">
      {cards.map((card) => (
        <article className="stat-card" key={card.title}>
          <span>{card.title}</span>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  );
}

export default StatsCards;
