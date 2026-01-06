const categories = [
  { id: "all", label: "Alle" },
  { id: "components", label: "PC Komponenten" },
  { id: "cleaning", label: "Reinigungsutensilien" }
];

export function CategoryPills({
  active,
  onChange
}: {
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onChange(category.id)}
          className={`rounded-full border px-4 py-2 text-xs transition ${
            active === category.id
              ? "border-glow bg-white/10 text-white"
              : "border-white/10 text-muted hover:text-white"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
