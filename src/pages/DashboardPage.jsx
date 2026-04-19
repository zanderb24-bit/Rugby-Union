import { useMemo, useState } from 'react';
import FixtureCard from '../components/FixtureCard';
import LeagueCard from '../components/LeagueCard';
import { fixtures, leagues, teams } from '../data/rugbyData';

export default function DashboardPage() {
  const [query, setQuery] = useState('');

  const upcomingFixtures = useMemo(
    () => [...fixtures].sort((a, b) => new Date(a.matchDate) - new Date(b.matchDate)),
    []
  );

  const filteredLeagues = leagues.filter((league) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const leagueTeams = teams.filter((team) => team.league === league.id);
    return (
      league.name.toLowerCase().includes(q) ||
      league.region.toLowerCase().includes(q) ||
      leagueTeams.some((team) => team.teamName.toLowerCase().includes(q))
    );
  });

  return (
    <div className="stack-lg">
      <section className="hero card">
        <p className="eyebrow">Global Rugby Union Dashboard</p>
        <h1>Your central hub for upcoming rugby union fixtures</h1>
        <p>
          Track key competitions, quickly drill into league schedules, and explore official team destinations.
        </p>
      </section>

      <section className="stack-md">
        <div className="section-heading-row">
          <h2>Browse leagues</h2>
          <input
            type="search"
            placeholder="Search leagues or teams"
            aria-label="Search leagues or teams"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="grid league-grid">
          {filteredLeagues.map((league) => (
            <LeagueCard
              key={league.id}
              league={league}
              fixtureCount={fixtures.filter((fixture) => fixture.league === league.id).length}
            />
          ))}
        </div>
      </section>

      <section className="stack-md">
        <h2>Upcoming fixtures across major competitions</h2>
        <div className="grid fixture-grid">
          {upcomingFixtures.map((fixture) => {
            const leagueName = leagues.find((league) => league.id === fixture.league)?.name ?? 'Unknown League';
            return <FixtureCard key={fixture.id} fixture={fixture} leagueName={leagueName} />;
          })}
        </div>
      </section>
    </div>
  );
}
