function formatDate(dateString) {
  return new Date(dateString).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default function FixtureCard({ fixture, leagueName }) {
  return (
    <article className="card fixture-card">
      <p className="meta">{leagueName}</p>
      <h3>
        {fixture.homeTeam} vs {fixture.awayTeam}
      </h3>
      <p>{formatDate(fixture.matchDate)}</p>
      <p>{fixture.venue}</p>
      <p className="meta">{fixture.round}</p>
    </article>
  );
}
