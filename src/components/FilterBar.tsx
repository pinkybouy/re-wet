"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { SlidersHorizontal, X } from "lucide-react";

const BRANDS = ["O'Neill", "Rip Curl", "Quiksilver", "Billabong", "Patagonia", "Mystic", "ION", "Other"] as const;
const THICKNESSES = ["2/2", "3/2", "4/3", "5/4", "6/5"] as const;
const CONDITIONS = ["Good", "Fair", "Poor"] as const;
const SIZES = ["XS", "S", "MS", "MT", "M", "ML", "LS", "LT", "L", "XL", "XXL"] as const;

interface FilterSection {
  key: string;
  label: string;
  options: readonly string[];
}

const FILTERS: FilterSection[] = [
  { key: "brand", label: "Brand", options: BRANDS },
  { key: "thickness", label: "Thick", options: THICKNESSES },
  { key: "condition", label: "Cond.", options: CONDITIONS },
  { key: "size", label: "Size", options: SIZES },
];

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeFilters = FILTERS.reduce<Record<string, string | null>>(
    (acc, f) => {
      acc[f.key] = searchParams.get(f.key);
      return acc;
    },
    {}
  );

  const hasActiveFilters = Object.values(activeFilters).some(Boolean);

  const setFilter = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || params.get(key) === value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const clearAll = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  return (
    <div
      className="sticky top-0 z-40 pb-3 pt-2 border-b"
      style={{
        backgroundColor: "var(--background)",
        borderColor: "var(--card-border)",
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between px-4 mb-2">
        <div className="flex items-center gap-2" style={{ color: "var(--muted)" }}>
          <SlidersHorizontal size={16} strokeWidth={2} />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Filters
          </span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-200"
            style={{
              backgroundColor: "var(--filter-bg)",
              color: "var(--muted)",
            }}
          >
            <X size={12} />
            Clear all
          </button>
        )}
      </div>

      {/* Filter rows */}
      <div className="flex flex-col gap-2">
        {FILTERS.map((section) => (
          <div key={section.key} className="flex items-center gap-2 px-4 min-w-0">
            <span
              className="shrink-0 text-[11px] font-semibold uppercase tracking-wide"
              style={{ color: "var(--muted-light)", width: "40px" }}
            >
              {section.label}
            </span>
            <div
              className="flex gap-1.5 overflow-x-auto hide-scrollbar min-w-0 flex-1 py-0.5"
            >
              {section.options.map((option) => {
                const isActive = activeFilters[section.key] === option;
                return (
                  <button
                    key={option}
                    onClick={() => setFilter(section.key, option)}
                    className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor: isActive
                        ? "var(--filter-active-bg)"
                        : "var(--filter-bg)",
                      color: isActive
                        ? "var(--filter-active-text)"
                        : "var(--foreground)",
                      boxShadow: isActive ? "var(--shadow-sm)" : "none",
                      transform: isActive ? "scale(1.05)" : "scale(1)",
                    }}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
