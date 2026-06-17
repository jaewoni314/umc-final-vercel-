import { memo } from "react";

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Input({ value, onChange }: InputProps) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder="영화 제목을 입력하세요"
      style={{
        width: "100%",
        background: "var(--surface-2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "10px 14px",
        fontSize: "0.875rem",
        color: "var(--text)",
        outline: "none",
        transition: "border-color var(--transition)",
      }}
      onFocus={e => (e.currentTarget.style.borderColor = "var(--accent)")}
      onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
    />
  );
}

export default memo(Input);