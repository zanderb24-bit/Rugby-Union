export const leagues = [
  { id: 'premiership-rugby', name: 'Premiership Rugby', region: 'England' },
  { id: 'united-rugby-championship', name: 'United Rugby Championship', region: 'Ireland, Italy, Scotland, South Africa, Wales' },
  { id: 'top-14', name: 'Top 14', region: 'France' },
  { id: 'super-rugby-pacific', name: 'Super Rugby Pacific', region: 'Australia, New Zealand, Pacific' },
  { id: 'champions-cup', name: 'Champions Cup', region: 'Europe' },
  { id: 'six-nations', name: 'Six Nations', region: 'Europe' },
  { id: 'rugby-championship', name: 'The Rugby Championship', region: 'Southern Hemisphere' }
];

export const teams = [
  { id: 'leicester-tigers', teamName: 'Leicester Tigers', league: 'premiership-rugby', country: 'England', officialWebsite: 'https://www.leicestertigers.com', description: 'Historic English club known for physical forward play and consistent title challenges.' },
  { id: 'saracens', teamName: 'Saracens', league: 'premiership-rugby', country: 'England', officialWebsite: 'https://saracens.com', description: 'Perennial contender with a strong academy and high-performance culture.' },
  { id: 'leinster', teamName: 'Leinster Rugby', league: 'united-rugby-championship', country: 'Ireland', officialWebsite: 'https://www.leinsterrugby.ie', description: 'Elite Irish province with a fast, skill-focused style and deep European pedigree.' },
  { id: 'stormers', teamName: 'DHL Stormers', league: 'united-rugby-championship', country: 'South Africa', officialWebsite: 'https://www.stormers.co.za', description: 'Cape Town side blending expansive attack with a physical set-piece platform.' },
  { id: 'toulouse', teamName: 'Stade Toulousain', league: 'top-14', country: 'France', officialWebsite: 'https://www.stadetoulousain.fr', description: 'One of Europe’s most decorated clubs with a dynamic attacking identity.' },
  { id: 'la-rochelle', teamName: 'Stade Rochelais', league: 'top-14', country: 'France', officialWebsite: 'https://www.staderochelais.com', description: 'Powerful French side built on defensive resilience and breakdown efficiency.' },
  { id: 'blues', teamName: 'Blues', league: 'super-rugby-pacific', country: 'New Zealand', officialWebsite: 'https://www.blues.rugby', description: 'Auckland franchise with elite backs and high-tempo transition rugby.' },
  { id: 'crusaders', teamName: 'Crusaders', league: 'super-rugby-pacific', country: 'New Zealand', officialWebsite: 'https://crusaders.co.nz', description: 'Championship-proven side renowned for disciplined systems and composure.' },
  { id: 'harlequins', teamName: 'Harlequins', league: 'champions-cup', country: 'England', officialWebsite: 'https://www.quins.co.uk', description: 'Creative, attack-minded club regularly featured in elite European competitions.' },
  { id: 'munster', teamName: 'Munster Rugby', league: 'champions-cup', country: 'Ireland', officialWebsite: 'https://www.munsterrugby.ie', description: 'Passionate Irish province famous for set-piece strength and defensive grit.' },
  { id: 'france', teamName: 'France', league: 'six-nations', country: 'France', officialWebsite: 'https://www.ffr.fr', description: 'National team combining power and flair, central to modern Six Nations narratives.' },
  { id: 'ireland', teamName: 'Ireland', league: 'six-nations', country: 'Ireland', officialWebsite: 'https://www.irishrugby.ie', description: 'Structured, efficient national side with a world-class tactical kicking game.' },
  { id: 'new-zealand', teamName: 'New Zealand', league: 'rugby-championship', country: 'New Zealand', officialWebsite: 'https://www.allblacks.com', description: 'Iconic international team known for skill execution and relentless tempo.' },
  { id: 'south-africa', teamName: 'South Africa', league: 'rugby-championship', country: 'South Africa', officialWebsite: 'https://www.springboks.rugby', description: 'World-class national side built on defensive pressure and set-piece dominance.' }
];

export const fixtures = [
  { id: 1, league: 'premiership-rugby', homeTeam: 'Leicester Tigers', awayTeam: 'Saracens', matchDate: '2026-04-26T15:00:00Z', venue: 'Mattioli Woods Welford Road', round: 'Round 19' },
  { id: 2, league: 'united-rugby-championship', homeTeam: 'Leinster Rugby', awayTeam: 'DHL Stormers', matchDate: '2026-04-27T17:35:00Z', venue: 'Aviva Stadium', round: 'Round 17' },
  { id: 3, league: 'top-14', homeTeam: 'Stade Toulousain', awayTeam: 'Stade Rochelais', matchDate: '2026-04-28T19:05:00Z', venue: 'Stadium de Toulouse', round: 'Round 23' },
  { id: 4, league: 'super-rugby-pacific', homeTeam: 'Blues', awayTeam: 'Crusaders', matchDate: '2026-04-25T06:05:00Z', venue: 'Eden Park', round: 'Week 11' },
  { id: 5, league: 'champions-cup', homeTeam: 'Harlequins', awayTeam: 'Munster Rugby', matchDate: '2026-05-02T14:00:00Z', venue: 'Twickenham Stoop', round: 'Quarter Final' },
  { id: 6, league: 'six-nations', homeTeam: 'France', awayTeam: 'Ireland', matchDate: '2027-02-06T20:00:00Z', venue: 'Stade de France', round: 'Round 1' },
  { id: 7, league: 'rugby-championship', homeTeam: 'New Zealand', awayTeam: 'South Africa', matchDate: '2026-08-15T07:05:00Z', venue: 'Eden Park', round: 'Round 1' }
];

// API integration note:
// Replace the static arrays above with fetch calls (or React Query hooks)
// mapped into this same shape so components remain unchanged.
