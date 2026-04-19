import { Link } from 'react-router-dom';

export default function LeagueCard({ league, fixtureCount }) {
  return (
    <article className="card league-card">
      <h3>{league.name}</h3>
      <p>{league.region}</p>
      <p className="meta">{fixtureCount} upcoming fixture(s)</p>
      <Link to={`/league/${league.id}`} className="card-link">
        View league
      </Link>
    </article>
  );
}
