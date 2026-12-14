const API_KEY = '123'; // Free test key TheSportsDB v1
const BASE_URL = `https://www.thesportsdb.com/api/v1/json/${API_KEY}`;

export async function getInitialTeams(league = 'English Premier League') {
  const res = await fetch(
    `${BASE_URL}/search_all_teams.php?l=${encodeURIComponent(league)}`
  );
  if (!res.ok) throw new Error('Gagal memuat daftar tim');
  const data = await res.json();
  return data.teams || [];
}

export async function searchTeams(keyword) {
  const res = await fetch(
    `${BASE_URL}/searchteams.php?t=${encodeURIComponent(keyword)}&s=Soccer`
  );
  if (!res.ok) throw new Error('Gagal melakukan pencarian');
  const data = await res.json();
  return data.teams || [];
}

export async function getTeamDetail(id) {
  const res = await fetch(`${BASE_URL}/lookupteam.php?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Gagal memuat detail tim');
  const data = await res.json();
  return data.teams && data.teams[0] ? data.teams[0] : null;
}