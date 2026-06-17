import { TMDB_BACKDROP_BASE_URL, TMDB_POSTER_BASE_URL } from "../constants/movie";
import type { Movie } from "../types/movie";

function getRatingStyle(v: number) {
  if (v >= 7) return { color: "#4be87a" };
  if (v >= 5) return { color: "#e8c84b" };
  return { color: "#e85555" };
}

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

function MovieModal({ movie, onClose }: MovieModalProps) {
  const handleSearchImdb = () => {
    window.open(`https://www.imdb.com/find?q=${encodeURIComponent(movie.title)}`, "_blank", "noopener,noreferrer");
  };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)", padding: 16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, maxWidth: 680, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ position: "relative" }}>
          {movie.backdrop_path ? (
            <img src={`${TMDB_BACKDROP_BASE_URL}${movie.backdrop_path}`} alt={movie.title}
              style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: "16px 16px 0 0" }} />
          ) : (
            <div style={{ width: "100%", aspectRatio: "16/9", background: "var(--surface-2)", borderRadius: "16px 16px 0 0" }} />
          )}
          <button onClick={onClose} aria-label="닫기" style={{ position: "absolute", top: 12, right: 12, width: 32, height: 32, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", color: "white", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>✕</button>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(22,22,26,1) 0%, transparent 100%)", padding: "32px 24px 20px" }}>
            <h2 style={{ fontSize: "1.375rem", fontWeight: 700, color: "white", letterSpacing: "-0.02em" }}>{movie.title}</h2>
            {movie.original_title !== movie.title && (
              <p style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{movie.original_title}</p>
            )}
          </div>
        </div>
        <div style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            {movie.poster_path && (
              <img src={`${TMDB_POSTER_BASE_URL}${movie.poster_path}`} alt={movie.title}
                style={{ width: 88, borderRadius: 8, flexShrink: 0, border: "1px solid var(--border)" }} />
            )}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: "1.75rem", fontWeight: 700, ...getRatingStyle(movie.vote_average) }}>
                  {movie.vote_average.toFixed(1)}
                </span>
                <div>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>평점</p>
                  <p style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{movie.vote_count.toLocaleString()}명 평가</p>
                </div>
              </div>
              <div>
                <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 4 }}>인기도 {movie.popularity.toFixed(0)}</p>
                <div style={{ height: 4, background: "var(--surface-2)", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${Math.min(movie.popularity, 100)}%`, background: "var(--accent)", borderRadius: 4 }} />
                </div>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>📅 {movie.release_date || "개봉일 미정"}</p>
            </div>
          </div>
          {movie.overview && (
            <div>
              <p style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>줄거리</p>
              <p style={{ fontSize: "0.875rem", color: "var(--text)", lineHeight: 1.7 }}>{movie.overview}</p>
            </div>
          )}
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button onClick={handleSearchImdb} style={{ background: "#f5c518", color: "#000", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: "0.875rem", fontWeight: 700, cursor: "pointer" }}>
              IMDb에서 검색
            </button>
            <button onClick={onClose} style={{ background: "transparent", color: "var(--text-muted)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 20px", fontSize: "0.875rem", fontWeight: 600, cursor: "pointer" }}>
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;