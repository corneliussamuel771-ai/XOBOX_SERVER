import express from "express";
import axios from "axios";

const router = express.Router();

const fetchTrailer = async (movieId) => {
  const TMDB_KEY = process.env.TMDB_KEY;
  const res = await axios.get(
    `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${TMDB_KEY}`,
  );

  const trailer = res.data.results.find(
    (v) => v.type === "Trailer" && v.site === "YouTube",
  );

  return trailer?.key;
};

/* ================= TRENDING MOVIES ================= */

router.get("/trending", async (req, res) => {
  try {
    const TMDB_KEY = process.env.TMDB_KEY;
    const response = await axios.get(
      `https://api.themoviedb.org/3/trending/movie/week?api_key=${TMDB_KEY}`,
    );

    const movies = await Promise.all(
      response.data.results.map(async (movie) => ({
        ...movie,
        trailerKey: await fetchTrailer(movie.id),
      })),
    );

    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch trending movies" });
  }
});

/* ================= POPULAR MOVIES ================= */

router.get("/popular", async (req, res) => {
  try {
    const TMDB_KEY = process.env.TMDB_KEY;
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_KEY}`,
    );

    const movies = await Promise.all(
      response.data.results.map(async (movie) => ({
        ...movie,
        trailerKey: await fetchTrailer(movie.id),
      })),
    );

    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch popular movies" });
  }
});

router.get("/search", async (req, res) => {
  try {
    const TMDB_KEY = process.env.TMDB_KEY;
    const query = req.query.query;

    const response = await axios.get(
      `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&query=${query}`,
    );

    res.json(response.data.results);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to search movies" });
  }
});

router.get("/details/:id", async (req, res) => {
  try {
    const TMDB_KEY = process.env.TMDB_KEY;
    const id = req.params.id;

    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_KEY}`,
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch movie details" });
  }
});

router.get("/trailer/:id", async (req, res) => {
  try {
    const TMDB_KEY = process.env.TMDB_KEY;
    const id = req.params.id;

    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${TMDB_KEY}`,
    );

    const trailer = response.data.results.find(
      (v) => v.type === "Trailer" && v.site === "YouTube",
    );

    res.json({ key: trailer?.key });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch trailer" });
  }
});

export default router;
