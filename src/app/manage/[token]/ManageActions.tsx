"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { markAsSold, deleteListing, extendListing } from "./actions";
import { CheckCircle, Trash2, RefreshCw, Loader2 } from "lucide-react";

export function ManageActions({
  token,
  status,
}: {
  token: string;
  status: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const handleAction = async (
    action: "sold" | "delete" | "extend"
  ) => {
    setLoading(action);
    setMessage("");

    let result;
    if (action === "sold") {
      result = await markAsSold(token);
    } else if (action === "delete") {
      result = await deleteListing(token);
    } else {
      result = await extendListing(token);
    }

    if (result.success) {
      const msgs = {
        sold: "Listing marked as sold!",
        delete: "Listing deleted.",
        extend: "Listing extended by 30 days!",
      };
      setMessage(msgs[action]);
      router.refresh();
    } else {
      setMessage(result.error || "Something went wrong.");
    }

    setLoading(null);
  };

  if (status === "deleted") {
    return (
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        This listing has been deleted and cannot be modified.
      </p>
    );
  }

  if (status === "sold") {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          This listing is marked as sold. You can still delete it.
        </p>
        <ActionButton
          onClick={() => handleAction("delete")}
          loading={loading === "delete"}
          icon={<Trash2 size={18} />}
          label="Delete Listing"
          color="var(--badge-sold)"
        />
        {message && (
          <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
            {message}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <ActionButton
        onClick={() => handleAction("sold")}
        loading={loading === "sold"}
        icon={<CheckCircle size={18} />}
        label="Mark as Sold"
        gradient="linear-gradient(135deg, #22c55e, #16a34a)"
      />
      <ActionButton
        onClick={() => handleAction("extend")}
        loading={loading === "extend"}
        icon={<RefreshCw size={18} />}
        label="Extend 30 Days"
        gradient="linear-gradient(135deg, #0ea5e9, #6366f1)"
      />
      <ActionButton
        onClick={() => {
          if (confirm("Are you sure you want to delete this listing? This cannot be undone.")) {
            handleAction("delete");
          }
        }}
        loading={loading === "delete"}
        icon={<Trash2 size={18} />}
        label="Delete Listing"
        color="var(--badge-sold)"
      />
      {message && (
        <p
          className="text-sm font-medium mt-2 text-center"
          style={{ color: "var(--accent)" }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

function ActionButton({
  onClick,
  loading,
  icon,
  label,
  gradient,
  color,
}: {
  onClick: () => void;
  loading: boolean;
  icon: React.ReactNode;
  label: string;
  gradient?: string;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-200 cursor-pointer"
      style={{
        background: gradient ?? "transparent",
        color: gradient ? "#fff" : color ?? "var(--foreground)",
        border: gradient ? "none" : `1px solid ${color ?? "var(--card-border)"}`,
        opacity: loading ? 0.6 : 1,
      }}
    >
      {loading ? <Loader2 size={18} className="animate-spin" /> : icon}
      {label}
    </button>
  );
}
