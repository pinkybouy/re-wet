"use client";

import Link from "next/link";
import Image from "next/image";
import { Waves } from "lucide-react";

export interface Listing {
  id: string;
  brand: string;
  thickness: string;
  condition: string;
  size: string;
  price: number;
  location: string | null;
  description: string | null;
  created_at: string;
  status: string;
  images?: string[] | null;
}

interface ListingCardProps {
  listing: Listing;
  index: number;
}

export function ListingCard({ listing, index }: ListingCardProps) {
  const conditionColor: Record<string, string> = {
    Good: "#22c55e",
    Fair: "#eab308",
    Poor: "#ef4444",
  };

  const hasImage = listing.images && listing.images.length > 0;

  return (
    <Link href={`/listing/${listing.id}`}>
      <article
        className="card-enter group relative flex flex-col overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
        style={{
          borderRadius: "var(--radius)",
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--card-border)",
          boxShadow: "var(--shadow-sm)",
          animationDelay: `${index * 60}ms`,
        }}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          {hasImage ? (
            <Image
              src={listing.images![0]}
              alt={`${listing.brand} ${listing.thickness}mm wetsuit`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="card-placeholder w-full h-full flex items-center justify-center">
              <Waves size={48} className="text-white/40" strokeWidth={1.5} />
            </div>
          )}
          {/* Price badge */}
          <div
            className="absolute bottom-3 right-3 rounded-full px-3 py-1 text-sm font-bold text-white"
            style={{
              backgroundColor: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
            }}
          >
            {listing.price} PLN
          </div>
          {/* Image count badge */}
          {hasImage && listing.images!.length > 1 && (
            <div
              className="absolute top-3 right-3 rounded-full px-2 py-0.5 text-[11px] font-medium text-white"
              style={{
                backgroundColor: "rgba(0,0,0,0.45)",
                backdropFilter: "blur(8px)",
              }}
            >
              📷 {listing.images!.length}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-center justify-between">
            <h3
              className="text-base font-semibold leading-tight truncate"
              style={{ color: "var(--foreground)" }}
            >
              {listing.brand}
            </h3>
            <span
              className="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--filter-bg)",
                color: "var(--muted)",
              }}
            >
              {listing.thickness}mm
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
            <span>Size {listing.size}</span>
            <span style={{ color: "var(--muted-light)" }}>·</span>
            <span
              className="font-medium"
              style={{ color: conditionColor[listing.condition] ?? "var(--muted)" }}
            >
              {listing.condition}
            </span>
          </div>

          {listing.location && (
            <p
              className="mt-auto text-xs truncate"
              style={{ color: "var(--muted-light)" }}
            >
              📍 {listing.location}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
