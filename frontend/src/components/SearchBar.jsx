export default function SearchBar({ value, onChange }) {
  return (
    <label className="search">
      Buscar por nombre
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
