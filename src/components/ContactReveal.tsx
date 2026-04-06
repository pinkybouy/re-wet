"use client";

import { useState } from "react";
import { Mail, Phone, Eye } from "lucide-react";

interface ContactRevealProps {
  listingId: string;
}

export function ContactReveal({ listingId }: ContactRevealProps) {
  const [revealed, setRevealed] = useState(false);
  const [contact, setContact] = useState<{
    email: string;
    phone: string | null;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleReveal = async () => {
    if (revealed) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/contact/${listingId}`);
      if (res.ok) {
        const data = await res.json();
        setContact(data);
        setRevealed(true);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  if (!revealed) {
    return (
      <button
        onClick={handleReveal}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-semibold text-white transition-all duration-200 cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
          boxShadow: "0 4px 14px rgba(14, 165, 233, 0.35)",
          opacity: loading ? 0.7 : 1,
        }}
      >
        <Eye size={20} />
        {loading ? "Loading..." : "Contact Seller"}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <a
        href={`mailto:${contact?.email}`}
        className="flex items-center gap-3 rounded-2xl px-5 py-4 transition-colors duration-200"
        style={{
          backgroundColor: "var(--filter-bg)",
          color: "var(--foreground)",
        }}
      >
        <Mail size={20} style={{ color: "var(--accent)" }} />
        <div>
          <p className="text-xs font-medium" style={{ color: "var(--muted)" }}>Email</p>
          <p className="text-sm font-semibold">{contact?.email}</p>
        </div>
      </a>
      {contact?.phone && (
        <a
          href={`tel:${contact.phone}`}
          className="flex items-center gap-3 rounded-2xl px-5 py-4 transition-colors duration-200"
          style={{
            backgroundColor: "var(--filter-bg)",
            color: "var(--foreground)",
          }}
        >
          <Phone size={20} style={{ color: "var(--accent)" }} />
          <div>
            <p className="text-xs font-medium" style={{ color: "var(--muted)" }}>Phone</p>
            <p className="text-sm font-semibold">{contact.phone}</p>
          </div>
        </a>
      )}
    </div>
  );
}
