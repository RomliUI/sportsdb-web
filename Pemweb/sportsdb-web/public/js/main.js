import { getInitialTeams, searchTeams } from './api.js';

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resetBtn = document.getElementById('reset-btn');
const cardsContainer = document.getElementById('cards-container');
const statusBar = document.getElementById('status-bar');

function setStatus(message, isError = false) {
  statusBar.textContent = message;
  statusBar.classList.toggle('error-text', isError);
}

function createTeamCard(team) {
  const card = document.createElement('article');
  card.className = 'team-card';

  const img = document.createElement('img');
  img.className = 'team-badge';
  img.src = team.strBadge || '';
  img.alt = team.strTeam ? `Logo ${team.strTeam}` : 'Logo tim';
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    img.style.visibility = 'hidden';
  });

  const title = document.createElement('h2');
  title.className = 'team-title';
  title.textContent = team.strTeam || 'Nama tidak tersedia';

  const meta = document.createElement('p');
  meta.className = 'team-meta';
  const league = team.strLeague || 'Liga tidak diketahui';
  const country = team.strCountry || '-';
  meta.textContent = `${league} • ${country}`;

  const link = document.createElement('a');
  link.className = 'detail-btn';
  link.href = `/detail.html?id=${encodeURIComponent(team.idTeam)}`;
  link.textContent = 'Lihat Detail';

  card.append(img, title, meta, link);
  return card;
}

function renderTeams(teams, headingInfo) {
  cardsContainer.innerHTML = '';

  if (!Array.isArray(teams) || teams.length === 0) {
    setStatus(`Tidak ada tim ditemukan untuk ${headingInfo}.`);
    return;
  }

  setStatus(`Menampilkan ${teams.length} tim (${headingInfo}).`);
  const fragment = document.createDocumentFragment();
  teams.forEach((team) => {
    fragment.appendChild(createTeamCard(team));
  });
  cardsContainer.appendChild(fragment);
}

async function loadInitial() {
  cardsContainer.innerHTML = '';
  setStatus('Memuat daftar tim sepak bola...');
  try {
    const teams = await getInitialTeams('English Premier League');
    renderTeams(teams, 'English Premier League');
  } catch (err) {
    setStatus(err.message || 'Terjadi kesalahan saat memuat data.', true);
  }
}

async function handleSearch(keyword) {
  const trimmed = keyword.trim();
  if (!trimmed) {
    await loadInitial();
    return;
  }

  cardsContainer.innerHTML = '';
  setStatus(`Mencari tim dengan kata kunci "${trimmed}"...`);
  try {
    const teams = await searchTeams(trimmed);
    renderTeams(teams, `pencarian "${trimmed}"`);
  } catch (err) {
    setStatus(err.message || 'Gagal melakukan pencarian.', true);
  }
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  handleSearch(searchInput.value);
});

resetBtn.addEventListener('click', () => {
  searchInput.value = '';
  loadInitial();
});

loadInitial();