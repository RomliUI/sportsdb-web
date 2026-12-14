import { getTeamDetail } from './api.js';

const detailStatus = document.getElementById('detail-status');
const detailCard = document.getElementById('detail-card');
const bannerWrap = document.getElementById('banner-wrap');
const teamBanner = document.getElementById('team-banner');
const teamBadge = document.getElementById('team-badge');
const teamName = document.getElementById('team-name');
const teamLeague = document.getElementById('team-league');
const teamCountry = document.getElementById('team-country');
const teamFormed = document.getElementById('team-formed');
const teamStadium = document.getElementById('team-stadium');
const teamCapacity = document.getElementById('team-capacity');
const teamDesc = document.getElementById('team-desc');

function setDetailStatus(message, isError = false) {
  detailStatus.textContent = message;
  detailStatus.classList.remove('hidden');
  detailStatus.classList.toggle('error-text', isError);
  detailCard.classList.add('hidden');
}

function renderTeamDetail(team) {
  const name = team.strTeam || 'Nama Tim Tidak Tersedia';
  document.title = `${name} - Detail Tim`;

  teamName.textContent = name;
  teamLeague.textContent = team.strLeague || 'Liga tidak diketahui';
  teamCountry.textContent = team.strCountry || '-';
  teamFormed.textContent = team.intFormedYear || '-';
  teamStadium.textContent = team.strStadium || '-';
  teamCapacity.textContent = team.intStadiumCapacity
    ? Number(team.intStadiumCapacity).toLocaleString('id-ID')
    : '-';
  teamDesc.textContent =
    team.strDescriptionEN || 'Deskripsi atau profil tim belum tersedia.';

  if (team.strBadge) {
    teamBadge.src = team.strBadge;
    teamBadge.alt = `Logo ${name}`;
    teamBadge.classList.remove('hidden');
    teamBadge.addEventListener('error', () => {
      teamBadge.classList.add('hidden');
    });
  } else {
    teamBadge.classList.add('hidden');
  }

  if (team.strBanner) {
    teamBanner.src = team.strBanner;
    teamBanner.alt = `Banner ${name}`;
    bannerWrap.classList.remove('hidden');
    teamBanner.addEventListener('error', () => {
      bannerWrap.classList.add('hidden');
    });
  } else {
    bannerWrap.classList.add('hidden');
  }

  detailStatus.classList.add('hidden');
  detailCard.classList.remove('hidden');
}

async function initDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    setDetailStatus('ID tim tidak ditemukan di URL. Kembali ke halaman utama.', true);
    return;
  }

  setDetailStatus('Memuat detail tim...');

  try {
    const team = await getTeamDetail(id);
    if (!team) {
      setDetailStatus('Data tim tidak ditemukan.', true);
      return;
    }
    renderTeamDetail(team);
  } catch (err) {
    setDetailStatus(err.message || 'Gagal memuat detail tim.', true);
  }
}

initDetail();