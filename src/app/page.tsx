import { Suspense } from "react";
import { createClient } from "@/utils/supabase/server";
import { FilterBar } from "@/components/FilterBar";
import { ListingCard } from "@/components/ListingCard";
import type { Listing } from "@/components/ListingCard";
import { Waves } from "lucide-react";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const filters = await searchParams;

  const supabase = await createClient();

  let listings: Listing[] | null = null;
  let loadError = false;

  try {
    let query = supabase
      .from("listings")
      .select("id, brand, thickness, condition, size, price, location, description, created_at, status")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (filters.brand && typeof filters.brand === "string") {
      query = query.eq("brand", filters.brand);
    }
    if (filters.thickness && typeof filters.thickness === "string") {
      query = query.eq("thickness", filters.thickness);
    }
    if (filters.condition && typeof filters.condition === "string") {
      query = query.eq("condition", filters.condition);
    }
    if (filters.size && typeof filters.size === "string") {
      query = query.eq("size", filters.size);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase query error:", error.message, error.code);
      // If table doesn't exist, show empty state instead of error
      if (error.code === "42P01" || error.message.includes("does not exist")) {
        listings = [];
      } else {
        loadError = true;
      }
    } else {
      listings = (data as Listing[]) ?? [];
    }
  } catch (e) {
    console.error("Unexpected error loading listings:", e);
    loadError = true;
  }

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Header */}
      <header className="px-4 pt-6 pb-2">
        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
            }}
          >
            <Waves size={20} className="text-white" strokeWidth={2.2} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none" style={{ color: "var(--foreground)" }}>
              re:wet
            </h1>
            <p className="text-[11px] font-medium tracking-wide" style={{ color: "var(--muted)" }}>
              Used wetsuits marketplace
            </p>
          </div>
        </div>
      </header>

      {/* Filters — wrapped in Suspense because useSearchParams needs it */}
      <Suspense fallback={null}>
        <FilterBar />
      </Suspense>

      {/* Feed */}
      <section className="flex-1 px-4 py-4">
        {loadError ? (
          <div className="mt-12 text-center">
            <p className="text-sm font-medium" style={{ color: "var(--badge-sold)" }}>
              Could not load listings. Please try again later.
            </p>
          </div>
        ) : !listings || listings.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mt-16 flex flex-col items-center gap-4 text-center px-4">
      <div
        className="flex items-center justify-center w-20 h-20 rounded-full"
        style={{ background: "var(--filter-bg)" }}
      >
        <Waves size={36} strokeWidth={1.5} style={{ color: "var(--muted-light)" }} />
      </div>
      <div>
        <p className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>No wetsuits found</p>
        <p className="mt-1 text-sm max-w-xs" style={{ color: "var(--muted)" }}>
          Try clearing your filters or check back soon — new listings are added daily.
        </p>
      </div>
    </div>
  );
}
