import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { ManageActions } from "./ManageActions";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import Link from "next/link";

export default async function ManagePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const supabase = await createClient();

  const { data: listing, error } = await supabase
    .from("listings")
    .select("id, brand, thickness, condition, size, price, status, created_at, expires_at, location")
    .eq("management_token", token)
    .single();

  if (error || !listing) {
    notFound();
  }

  const createdDate = new Date(listing.created_at).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const expiresDate = new Date(listing.expires_at).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
    active: { bg: "#dcfce7", text: "#16a34a", label: "Active" },
    sold: { bg: "#fef3c7", text: "#d97706", label: "Sold" },
    deleted: { bg: "#fee2e2", text: "#dc2626", label: "Deleted" },
  };

  const statusInfo = statusStyles[listing.status] ?? statusStyles.active;

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden px-4 py-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium mb-6"
        style={{ color: "var(--accent)" }}
      >
        <ArrowLeft size={18} />
        Back to listings
      </Link>

      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--foreground)" }}>
        Manage Listing
      </h1>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
        Use the actions below to manage your listing.
      </p>

      {/* Listing summary card */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--card-border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
              {listing.brand}
            </h2>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              {listing.thickness}mm · Size {listing.size} · {listing.price} PLN
            </p>
          </div>
          <span
            className="shrink-0 rounded-full px-3 py-1 text-xs font-bold"
            style={{
              backgroundColor: statusInfo.bg,
              color: statusInfo.text,
            }}
          >
            {statusInfo.label}
          </span>
        </div>

        <div className="flex flex-col gap-2 text-xs" style={{ color: "var(--muted)" }}>
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span>Listed: {createdDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag size={14} />
            <span>Expires: {expiresDate}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <ManageActions token={token} status={listing.status} />
    </div>
  );
}
