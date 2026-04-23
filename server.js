import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import moviesRoutes from "./routes/movies.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/movies", moviesRoutes);

app.get("/", (req, res) => {
  res.send("MovieBox Server Running");
});

const PORT = process.env.PORT || 5000;
console.log(process.env.TMDB_KEY);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
