import type { TaskStatus } from "../types/task";

type Filter = "all" | TaskStatus;

interface FilterBarProps {
  active: Filter;
  onChange: (filter: Filter) => void;
}

export function FilterBar({ active, onChange }: FilterBarProps) {
  const filters: Filter[] = ["all", "pending", "completed"];
  return (
    <div className="filter-bar" aria-label="Filter tasks by status">
      {filters.map((filter) => (
        <button key={filter} className={active === filter ? "active" : "secondary"} onClick={() => onChange(filter)}>
          {filter[0].toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
}
