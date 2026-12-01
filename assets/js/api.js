"use strict";

// Hàm fetch TMDB dùng chung cho trang chủ và movie.html.
// Giữ chữ ký getData(path, extra) để các luồng đã làm không phải viết lại.
async function getData(path, extra = "") {
  if (!TMDB_CONFIG.API_KEY) throw new Error("Configure your TMDB API key in assets/js/config.js.");
  const url = new URL(TMDB_CONFIG.API_URL + path);
  url.searchParams.set("api_key", TMDB_CONFIG.API_KEY);
  url.searchParams.set("language", TMDB_CONFIG.LANGUAGE);

  // Mã cũ truyền extra như &query=... hoặc &append_to_response=credits.
  const params = new URLSearchParams(extra.replace(/^[?&]/, ""));
  params.forEach((value, key) => url.searchParams.set(key, value));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  let response;
  try {
    response = await fetch(url, { signal: controller.signal });
  } catch (error) {
    if (error.name === "AbortError") throw new Error("TMDB took too long to respond. Please try again.");
    throw new Error("Could not connect to TMDB. Check your connection and try again.");
  } finally { clearTimeout(timer); }
  if (!response.ok) {
    if (response.status === 401) throw new Error("TMDB API key is missing or invalid.");
    if (response.status === 404) throw new Error("This movie was not found on TMDB.");
    if (response.status === 429) throw new Error("TMDB is busy. Wait a moment and try again.");
    throw new Error(`TMDB request failed (HTTP ${response.status}).`);
  }
  return response.json();
}

async function fetchRelatedMovies(id) {
  if (!/^[1-9]\d{0,8}$/.test(String(id))) throw new Error("Invalid movie ID.");
  const data = await getData(`/movie/${id}/similar`);
  if (!Array.isArray(data?.results)) throw new Error("TMDB returned an invalid movie list.");
  return data.results.filter(movie => movie && Number.isInteger(movie.id) && movie.id !== Number(id)).slice(0, 4);
}

// Trang chi tiết nhận một object, không dùng data.results như danh sách.
async function fetchMovieDetails(id) {
  if (!/^[1-9]\d{0,8}$/.test(String(id))) throw new Error("Choose a valid movie from the catalog.");
  const movie = await getData(`/movie/${id}`, "&append_to_response=credits");
  if (!movie || movie.id !== Number(id) || typeof movie.title !== "string") throw new Error("TMDB returned invalid movie details.");
  return movie;
}
