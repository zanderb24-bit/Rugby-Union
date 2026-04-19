import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { leagues, teams } from '../data/rugbyData';

export default function TeamPage() {
  const { teamId } = useParams();
  const team = teams.find((entry) => entry.id === teamId);

  if (!team) {
    return (
      <section className="card">
        <h1>Team not found</h1>
        <Link to="/" className="card-link">
          Back to dashboard
        </Link>
      </section>
    );
  }

  const league = leagues.find((entry) => entry.id === team.league);

  return (
    <div className="stack-lg">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', path: '/' },
          { label: league?.name ?? 'League', path: `/league/${team.league}` },
          { label: team.teamName }
        ]}
      />

      <section className="card stack-md">
        <p className="eyebrow">Team profile</p>
        <h1>{team.teamName}</h1>
        <p>{team.description}</p>
        <div className="meta-list">
          <p>
            <strong>League:</strong> {league?.name}
          </p>
          <p>
            <strong>Country:</strong> {team.country}
          </p>
        </div>
        <a href={team.officialWebsite} target="_blank" rel="noreferrer" className="card-link">
          Visit official website
        </a>
      </section>

      <section className="card">
        <h2>Future expansion area</h2>
        <p>Reserve this space for squad lists, standings snapshots, recent results, and player statistics.</p>
      </section>
    </div>
  );
}
