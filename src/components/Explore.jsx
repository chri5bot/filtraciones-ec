export default function Explore({ active, counts, preview }) {
  return (
    <nav aria-label="Explorar">
      {["Filtraciones", "Empresas", "Instituciones"].map((label) => {
        const key = label.toLowerCase();
        return (
          <a
            key={key}
            href={"/" + key}
            aria-current={
              key === active ? (preview ? "true" : "page") : undefined
            }
          >
            {label} <span>{counts[key]}</span>
          </a>
        );
      })}
    </nav>
  );
}
