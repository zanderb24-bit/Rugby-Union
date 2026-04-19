import { Link } from 'react-router-dom';

export default function TeamCard({ team, leagueName }) {
  return (
    <article className="card team-card">
      <h3>{team.teamName}</h3>
      <p>{team.country}</p>
      <p className="meta">{leagueName}</p>
      <p>{team.description}</p>
      <div className="team-actions">
        <Link to={`/team/${team.id}`} className="card-link">
          Team page
        </Link>
        <a href={team.officialWebsite} target="_blank" rel="noreferrer" className="card-link secondary">
          Official website
        </a>
      </div>
    </article>
  );
}
