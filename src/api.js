import axios from "axios";

export const API_BASE =
  import.meta.env.VITE_API_BASE || "http://localhost:4000";

export const client = axios.create({
  baseURL: API_BASE,
  headers: { Accept: "application/json" },
});

export function normalizeId(doc) {
  if (!doc) return "";
  if (typeof doc._id === "string") return doc._id;
  if (doc._id && typeof doc._id.$oid === "string") return doc._id.$oid;
  return "";
}

export async function fetchAllMovies() {
  const res = await client.get("/api/movies");
  return res.data || [];
}

export async function createMovieApi(payload) {
  const res = await client.post("/api/movies", payload, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
}

export async function createBulkMoviesApi(moviesArray) {
  const res = await client.post("/api/movies/bulk", moviesArray, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
}

export async function markWatchedApi(id) {
  const res = await client.put(`/api/movies/${id}`, null, {
    headers: { Accept: "application/json" },
  });
  return res.data;
}

export async function deleteOneApi(id) {
  const res = await client.delete(`/api/movies/${id}`);
  return res.data;
}

export async function deleteAllApi() {
  const res = await client.delete("/api/movies");
  return res.data;
}
