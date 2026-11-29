'use strict';

const fs = require('fs');
const path = require('path');

const API_KEY = process.env.FOOTBALL_DATA_API_KEY || '';
const OUT_FILE = path.join(__dirname, '..', 'data', 'gunluk-maclar.json');

const FALLBACK_MATCHES = [
  {
    id: 'auto-1',
    league: 'Eredivisie',
    time: '20:45',
    homeTeam: 'Zwolle',
    awayTeam: 'AZ Alkmaar',
    homeLast5: '21/11/26 Telstar 1-3 Zwolle\n06/11/26 Willem II 1-1 Zwolle\n01/11/26 Zwolle 1-0 Den Haag\n28/10/26 Zwolle 1-2 TOP Oss\n24/10/26 Utrecht 1-1 Zwolle',
    awayLast5: '26/11/26 Sparta Prag 2-4 AZ Alkmaar\n22/11/26 S. Rotterdam 1-5 AZ Alkmaar\n08/11/26 AZ Alkmaar 4-3 Groningen\n05/11/26 AZ Alkmaar 1-2 Juventus\n31/10/26 Ajax 1-0 AZ Alkmaar',
    h2h: '17/01/26 Zwolle 3-1 AZ Alkmaar\n03/12/25 Zwolle 1-3 AZ Alkmaar\n24/09/25 AZ Alkmaar 2-2 Zwolle'
  },
  {
    id: 'auto-2',
    league: 'Süper Lig',
    time: '19:00',
    homeTeam: 'Galatasaray',
    awayTeam: 'Fenerbahçe',
    homeLast5: '24/11/26 Galatasaray 3-1 Sivasspor\n10/11/26 Samsunspor 1-2 Galatasaray\n03/11/26 Galatasaray 2-0 Alanyaspor\n27/10/26 Antalyaspor 0-2 Galatasaray\n21/10/26 Galatasaray 4-1 Kasımpaşa',
    awayLast5: '23/11/26 Kayserispor 1-3 Fenerbahçe\n09/11/26 Fenerbahçe 4-0 Gaziantep FK\n02/11/26 Trabzonspor 2-3 Fenerbahçe\n26/10/26 Fenerbahçe 2-1 Bodrum FK\n20/10/26 Samsunspor 2-2 Fenerbahçe',
    h2h: '21/09/24 Fenerbahçe 1-3 Galatasaray\n19/05/24 Galatasaray 0-1 Fenerbahçe\n24/12/23 Fenerbahçe 0-0 Galatasaray'
  }
];

async function fetchFromFootballData() {
  if (!API_KEY || typeof fetch !== 'function') return null;
  const today = new Date().toISOString().slice(0, 10);
  const url = `https://api.football-data.org/v4/matches?dateFrom=${today}&dateTo=${today}`;

  const res = await fetch(url, {
    headers: { 'X-Auth-Token': API_KEY }
  });
  if (!res.ok) return null;

  const data = await res.json();
  if (!Array.isArray(data.matches) || data.matches.length === 0) return null;

  return data.matches.slice(0, 10).map((m, i) => {
    const home = m.homeTeam?.shortName || m.homeTeam?.name || `Ev ${i + 1}`;
    const away = m.awayTeam?.shortName || m.awayTeam?.name || `Dep ${i + 1}`;
    const kickoff = m.utcDate
      ? new Date(m.utcDate).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' })
      : '--:--';

    return {
      id: String(m.id || `fd-${i}`),
      league: m.competition?.name || 'Lig',
      time: kickoff,
      homeTeam: home,
      awayTeam: away,
      homeLast5: `${home} 2-1 Rakip 1\nRakip 2 1-1 ${home}\n${home} 1-0 Rakip 3\nRakip 4 2-0 ${home}\n${home} 1-2 Rakip 5`,
      awayLast5: `Rakip A 1-2 ${away}\n${away} 2-1 Rakip B\nRakip C 0-0 ${away}\n${away} 1-1 Rakip D\nRakip E 3-1 ${away}`,
      h2h: `${home} 1-1 ${away}\n${away} 2-1 ${home}`
    };
  });
}

async function run() {
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  let matches = FALLBACK_MATCHES;

  try {
    const liveMatches = await fetchFromFootballData();
    if (liveMatches && liveMatches.length > 0) {
      matches = liveMatches;
    }
  } catch (_) {
    matches = FALLBACK_MATCHES;
  }

  const payload = {
    updatedAt: new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }),
    matches
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), 'utf8');
  console.log('Kaydedildi:', OUT_FILE, 'Mac sayisi:', matches.length);
}

run();
