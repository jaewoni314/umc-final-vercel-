import { useCallback, useMemo, useState } from "react";
import MovieFilter from "../components/MovieFilter";
import MovieList from "../components/MovieList";
import MovieModal from "../components/MovieModal";
import { useFetch } from "../hooks/useFetch";
import type { Movie, MovieFilters, MovieLanguage } from "../types/movie";

const INITIAL_FILTERS: MovieFilters = { query: "", include_adult: false, language: "ko-KR" };

function HomePage() {
  const [draftFilters, setDraftFilters] = useState<MovieFilters>(INITIAL_FILTERS);
  const [submittedFilters, setSubmittedFilters] = useState<MovieFilters>(INITIAL_FILTERS);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const { data, isLoading, error } = useFetch(submittedFilters);

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); setSubmittedFilters(draftFilters); }, [draftFilters]);
  const handleQueryChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => { setDraftFilters(prev => ({ ...prev, query: e.target.value })); }, []);
  const handleIncludeAdultChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => { setDraftFilters(prev => ({ ...prev, include_adult: e.target.checked })); }, []);
  const handleLanguageChange = useCallback((language: MovieLanguage) => { setDraftFilters(prev => ({ ...prev, language })); }, []);
  const handleSelectMovie = useCallback((movie: Movie) => setSelectedMovie(movie), []);
  const handleCloseModal = useCallback(() => setSelectedMovie(null), []);
  const movies = useMemo(() => data?.results ?? [], [data]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", padding: "24px 16px" }}>
      <header style={{ maxWidth: 1000, margin: "0 auto 32px", display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="8" fill="var(--accent)"/>
          <path d="M7 8h2v2H7V8zm4 0h2v2h-2V8zm4 0h2v2h-2V8zm4 0h2v2h-2V8zM7 18h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM6 11h16v6H6v-6z" fill="#0d0d0f"/>
        </svg>
        <h1 style={{ fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.02em" }}>CineSearch</h1>
        {data && (
          <span style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--text-muted)", background: "var(--surface-2)", padding: "4px 10px", borderRadius: 20, border: "1px solid var(--border)" }}>
            {data.results.length}개 결과 · {data.total_pages}페이지
          </span>
        )}
      </header>

      <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
        <MovieFilter query={draftFilters.query} includeAdult={draftFilters.include_adult} language={draftFilters.language}
          onSubmit={handleSubmit} onQueryChange={handleQueryChange} onIncludeAdultChange={handleIncludeAdultChange} onLanguageChange={handleLanguageChange} />

        {isLoading && (
          <div style={{ display: "flex", justifyContent: "center", padding: "48px 0" }}>
            <div style={{ width: 36, height: 36, border: "3px solid var(--border)", borderTop: "3px solid var(--accent)", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {error && (
          <div style={{ background: "rgba(232,85,85,0.1)", border: "1px solid rgba(232,85,85,0.3)", borderRadius: "var(--radius)", padding: "14px 18px", color: "#ff8080", fontSize: "0.875rem" }}>
            ⚠️ {error}
          </div>
        )}

        {!isLoading && movies.length === 0 && submittedFilters.query && !error && (
          <div style={{ textAlign: "center", padding: "64px 0", color: "var(--text-muted)" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🎬</div>
            <p style={{ fontWeight: 600, color: "var(--text)" }}>검색 결과가 없습니다</p>
            <p style={{ fontSize: "0.875rem", marginTop: 4 }}>다른 키워드로 검색해보세요</p>
          </div>
        )}

        {movies.length > 0 && <MovieList movies={movies} onSelectMovie={handleSelectMovie} />}
      </div>

      {selectedMovie && <MovieModal movie={selectedMovie} onClose={handleCloseModal} />}
    </div>
  );
}

export default HomePage;