import type { MovieLanguage } from "../types/movie";
import Input from "./Input";
import LanguageSelector from "./LanguageSelector";

interface MovieFilterProps {
  query: string;
  includeAdult: boolean;
  language: MovieLanguage;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onQueryChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onIncludeAdultChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLanguageChange: (language: MovieLanguage) => void;
}

function MovieFilter({
  query, includeAdult, language,
  onSubmit, onQueryChange, onIncludeAdultChange, onLanguageChange,
}: MovieFilterProps) {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 260px" }}>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            영화 제목
          </label>
          <Input value={query} onChange={onQueryChange} />
        </div>
        <div style={{ flex: "0 0 140px" }}>
          <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            언어
          </label>
          <LanguageSelector language={language} onChange={onLanguageChange} />
        </div>
        <div style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end" }}>
          <button
            type="submit"
            style={{
              background: "var(--accent)",
              color: "#0d0d0f",
              border: "none",
              borderRadius: "var(--radius)",
              padding: "10px 24px",
              fontSize: "0.875rem",
              fontWeight: 700,
              cursor: "pointer",
              transition: "var(--transition)",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            🔍 검색
          </button>
        </div>
      </div>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: "0.8125rem", color: "var(--text-muted)", cursor: "pointer" }}>
        <input type="checkbox" checked={includeAdult} onChange={onIncludeAdultChange} style={{ accentColor: "var(--accent)", width: 14, height: 14 }} />
        성인 콘텐츠 표시
      </label>
    </form>
  );
}

export default MovieFilter;