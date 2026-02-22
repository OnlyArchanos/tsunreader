import axios from 'axios';

const BASE = 'https://api.jikan.moe/v4';

const api = axios.create({
  baseURL: BASE,
  timeout: 10000,
});

// Jikan has rate limits (3 req/sec), so we add a small delay wrapper
let lastRequest = 0;
async function throttledGet(url, params) {
  const now = Date.now();
  const diff = now - lastRequest;
  if (diff < 350) {
    await new Promise(r => setTimeout(r, 350 - diff));
  }
  lastRequest = Date.now();
  return api.get(url, { params });
}

export async function searchManga(query, options = {}) {
  const { data } = await throttledGet('/manga', {
    q: query,
    page: options.page || 1,
    limit: options.limit || 20,
    order_by: options.orderBy || 'popularity',
    sort: options.sort || 'asc',
    type: options.type,
    status: options.status,
  });
  return {
    manga: data.data?.map(formatJikanManga) || [],
    pagination: data.pagination,
  };
}

export async function getTopManga(options = {}) {
  const { data } = await throttledGet('/top/manga', {
    page: options.page || 1,
    limit: options.limit || 20,
    filter: options.filter || 'bypopularity',
    type: options.type,
  });
  return {
    manga: data.data?.map(formatJikanManga) || [],
    pagination: data.pagination,
  };
}

export async function getMangaById(malId) {
  const { data } = await throttledGet(`/manga/${malId}`);
  return formatJikanManga(data.data);
}

export async function getMangaRecommendations(malId) {
  const { data } = await throttledGet(`/manga/${malId}/recommendations`);
  return data.data?.map(rec => ({
    entry: formatJikanManga(rec.entry),
    votes: rec.votes,
  })) || [];
}

export async function getSeasonalAnime(year, season) {
  const { data } = await throttledGet(`/seasons/${year}/${season}`, {
    limit: 20,
  });
  return data.data?.map(a => ({
    malId: a.mal_id,
    title: a.title,
    titleEnglish: a.title_english,
    image: a.images?.jpg?.large_image_url || a.images?.jpg?.image_url,
    score: a.score,
    synopsis: a.synopsis,
    type: a.type,
  })) || [];
}

function formatJikanManga(manga) {
  if (!manga) return null;
  return {
    malId: manga.mal_id,
    title: manga.title_english || manga.title,
    titleJapanese: manga.title_japanese,
    image: manga.images?.jpg?.large_image_url || manga.images?.jpg?.image_url,
    score: manga.score,
    scoredBy: manga.scored_by,
    rank: manga.rank,
    popularity: manga.popularity,
    members: manga.members,
    synopsis: manga.synopsis,
    status: manga.status,
    chapters: manga.chapters,
    volumes: manga.volumes,
    type: manga.type,
    genres: manga.genres?.map(g => g.name) || [],
    themes: manga.themes?.map(t => t.name) || [],
    demographics: manga.demographics?.map(d => d.name) || [],
    authors: manga.authors?.map(a => a.name) || [],
    serializations: manga.serializations?.map(s => s.name) || [],
    published: manga.published?.string,
  };
}
