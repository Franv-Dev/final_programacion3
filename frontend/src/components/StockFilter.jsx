export default function StockFilter({ products, value, onChange }) {
  const disponibles = products.filter((p) => p.stock > 0).length;
  const opciones = [
    { id: 'todos', label: 'Todos', cantidad: products.length },
    { id: 'disponibles', label: 'Disponibles', cantidad: disponibles },
    { id: 'agotados', label: 'Agotados', cantidad: products.length - disponibles },
  ];

  return (
    <div className="filters">
      {opciones.map((opcion) => (
        <button
          key={opcion.id}
          type="button"
          className="filter"
          aria-pressed={value === opcion.id}
          onClick={() => onChange(opcion.id)}
        >
          <strong>{opcion.cantidad}</strong>
          {opcion.label}
        </button>
      ))}
    </div>
  );
}
