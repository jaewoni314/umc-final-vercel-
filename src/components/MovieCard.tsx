import { memo } from "react";
import { TMDB_POSTER_BASE_URL } from "../constants/movie";
import type { Movie } from "../types/movie";

function getRatingStyle(v: number) {
  if (v >= 7) return { bg: "rgba(75,232,122,0.2)", color: "#4be87a" };
  if (v >= 5) return { bg: "rgba(232,200,75,0.2)", color: "#e8c84b" };
  return { bg: "rgba(232,85,85,0.2)", color: "#e85555" };
}

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
}

function MovieCard({ movie, onSelect }: MovieCardProps) {
  const ratingStyle = getRatingStyle(movie.vote_average);
  return (
    <div
      onClick={() => onSelect(movie)}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform var(--transition), box-shadow var(--transition), border-color var(--transition)",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.4)";
        e.currentTarget.style.borderColor = "rgba(232,184,75,0.3)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      <div style={{ position: "relative", aspectRatio: "2/3", background: "var(--surface-2)" }}>
        {movie.poster_path ? (
          <img src={`${TMDB_POSTER_BASE_URL}${movie.poster_path}`} alt={movie.title} loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "2rem" }}>🎬</div>
        )}
        <span style={{
          position: "absolute", top: 8, right: 8,
          background: ratingStyle.bg,
          color: ratingStyle.color,
          backdropFilter: "blur(8px)",
          border: `1px solid ${ratingStyle.color}40`,
          borderRadius: 20,
          padding: "2px 8px",
          fontSize: "0.7rem",
          fontWeight: 700,
        }}>
          ★ {movie.vote_average.toFixed(1)}
        </span>
      </div>
      <div style={{ padding: "12px 14px" }}>
        <h3 style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: 4 }}>
          {movie.title}
        </h3>
        <p style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
          {movie.release_date?.slice(0, 4) || "—"}
        </p>
      </div>
    </div>
  );
}

export default memo(MovieCard);