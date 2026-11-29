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
     }
   ];
   async function run() {
     fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
     const payload = {
       updatedAt: new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }),
       matches: FALLBACK_MATCHES
     };
     fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), 'utf8');
     console.log('Kaydedildi:', OUT_FILE);
   }
   run();
