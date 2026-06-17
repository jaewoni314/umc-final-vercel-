interface SelectOption<T extends string> {
  label: string;
  value: T;
}
interface SelectBoxProps<T extends string> {
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
}

function SelectBox<T extends string>({ value, options, onChange }: SelectBoxProps<T>) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      style={{
        width: "100%",
        background: "var(--surface-2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "10px 14px",
        fontSize: "0.875rem",
        color: "var(--text)",
        cursor: "pointer",
        outline: "none",
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} style={{ background: "var(--surface-2)" }}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default SelectBox;