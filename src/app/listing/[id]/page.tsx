import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { ImageCarousel } from "@/components/ImageCarousel";
import { ContactReveal } from "@/components/ContactReveal";
import { ArrowLeft, MapPin, Calendar, Ruler, Droplets, Star } from "lucide-react";

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  // First try with images column, fallback without it
  let listing;
  const { data, error } = await supabase
    .from("listings")
    .select("id, brand, thickness, condition, size, price, description, location, created_at, status, images")
    .eq("id", id)
    .eq("status", "active")
    .single();

  if (error || !data) {
    // Maybe images column doesn't exist yet — try without it
    const { data: fallback, error: fallbackErr } = await supabase
      .from("listings")
      .select("id, brand, thickness, condition, size, price, description, location, created_at, status")
      .eq("id", id)
      .eq("status", "active")
      .single();

    if (fallbackErr || !fallback) {
      notFound();
    }
    listing = { ...fallback, images: [] as string[] };
  } else {
    listing = data;
  }

  const createdDate = new Date(listing.created_at).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const conditionColor: Record<string, string> = {
    Good: "#22c55e",
    Fair: "#eab308",
    Poor: "#ef4444",
  };

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Back button */}
      <div className="px-4 pt-4 pb-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200"
          style={{ color: "var(--accent)" }}
        >
          <ArrowLeft size={18} />
          Back to listings
        </Link>
      </div>

      {/* Image carousel */}
      <ImageCarousel
        images={listing.images ?? []}
        brand={listing.brand}
      />

      {/* Content */}
      <div className="flex flex-col gap-5 px-4 py-5">
        {/* Title & Price */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1
              className="text-2xl font-bold tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              {listing.brand}
            </h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--muted)" }}>
              {listing.thickness}mm · Size {listing.size}
            </p>
          </div>
          <div
            className="shrink-0 rounded-2xl px-4 py-2 text-xl font-bold text-white"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
            }}
          >
            {listing.price} PLN
          </div>
        </div>

        {/* Specs grid */}
        <div
          className="grid grid-cols-2 gap-3 rounded-2xl p-4"
          style={{ backgroundColor: "var(--filter-bg)" }}
        >
          <SpecItem
            icon={<Droplets size={16} style={{ color: "var(--accent)" }} />}
            label="Thickness"
            value={`${listing.thickness}mm`}
          />
          <SpecItem
            icon={<Ruler size={16} style={{ color: "var(--accent)" }} />}
            label="Size"
            value={listing.size}
          />
          <SpecItem
            icon={
              <Star
                size={16}
                style={{ color: conditionColor[listing.condition] ?? "var(--accent)" }}
              />
            }
            label="Condition"
            value={listing.condition}
            valueColor={conditionColor[listing.condition]}
          />
          <SpecItem
            icon={<MapPin size={16} style={{ color: "var(--accent)" }} />}
            label="Location"
            value={listing.location ?? "Not specified"}
          />
        </div>

        {/* Description */}
        {listing.description && (
          <div>
            <h2
              className="text-sm font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--muted)" }}
            >
              Description
            </h2>
            <p
              className="text-sm leading-relaxed whitespace-pre-wrap"
              style={{ color: "var(--foreground)" }}
            >
              {listing.description}
            </p>
          </div>
        )}

        {/* Date */}
        <div className="flex items-center gap-2 text-xs" style={{ color: "var(--muted-light)" }}>
          <Calendar size={14} />
          <span>Listed on {createdDate}</span>
        </div>

        {/* Contact */}
        <div className="mt-1">
          <ContactReveal listingId={listing.id} />
        </div>
      </div>
    </div>
  );
}

function SpecItem({
  icon,
  label,
  value,
  valueColor,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {icon}
      <div>
        <p className="text-[11px] font-medium" style={{ color: "var(--muted-light)" }}>
          {label}
        </p>
        <p
          className="text-sm font-semibold"
          style={{ color: valueColor ?? "var(--foreground)" }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
