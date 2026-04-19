import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import FixtureCard from '../components/FixtureCard';
import TeamCard from '../components/TeamCard';
import { fixtures, leagues, teams } from '../data/rugbyData';

export default function LeaguePage() {
  const { leagueId } = useParams();
  const league = leagues.find((entry) => entry.id === leagueId);

  if (!league) {
    return (
      <section className="card">
        <h1>League not found</h1>
        <Link to="/" className="card-link">
          Back to dashboard
        </Link>
      </section>
    );
  }

  const leagueFixtures = fixtures
    .filter((fixture) => fixture.league === league.id)
    .sort((a, b) => new Date(a.matchDate) - new Date(b.matchDate));
  const leagueTeams = teams.filter((team) => team.league === league.id);

  return (
    <div className="stack-lg">
      <Breadcrumbs items={[{ label: 'Dashboard', path: '/' }, { label: league.name }]} />
      <section className="card">
        <h1>{league.name}</h1>
        <p>{league.region}</p>
      </section>

      <section className="stack-md">
        <h2>Upcoming fixtures</h2>
        <div className="grid fixture-grid">
          {leagueFixtures.map((fixture) => (
            <FixtureCard key={fixture.id} fixture={fixture} leagueName={league.name} />
          ))}
        </div>
      </section>

      <section className="stack-md">
        <h2>Teams</h2>
        <div className="grid team-grid">
          {leagueTeams.map((team) => (
            <TeamCard key={team.id} team={team} leagueName={league.name} />
          ))}
        </div>
      </section>
    </div>
  );
}
