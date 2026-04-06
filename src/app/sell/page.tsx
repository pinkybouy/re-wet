"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import imageCompression from "browser-image-compression";
import { createClient } from "@/utils/supabase/client";
import { createListing } from "./actions";
import {
  Camera,
  X,
  ChevronRight,
  ChevronLeft,
  Tag,
  Mail,
  CheckCircle,
  Copy,
  Loader2,
} from "lucide-react";

const BRANDS = ["O'Neill", "Rip Curl", "Quiksilver", "Billabong", "Patagonia", "Mystic", "ION", "Other"] as const;
const THICKNESSES = ["2/2", "3/2", "4/3", "5/4", "6/5"] as const;
const CONDITIONS = ["Good", "Fair", "Poor"] as const;
const SIZES = ["XS", "S", "MS", "MT", "M", "ML", "LS", "LT", "L", "XL", "XXL"] as const;

interface FormData {
  images: File[];
  imageUrls: string[];
  brand: string;
  thickness: string;
  condition: string;
  size: string;
  price: string;
  description: string;
  contact_email: string;
  contact_phone: string;
  location: string;
}

const INITIAL_FORM: FormData = {
  images: [],
  imageUrls: [],
  brand: "",
  thickness: "",
  condition: "",
  size: "",
  price: "",
  description: "",
  contact_email: "",
  contact_phone: "",
  location: "",
};

export default function SellPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    listingId: string;
    managementToken: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  // --- Step 1: Photos ---
  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remaining = 4 - form.images.length;
    const toAdd = files.slice(0, remaining);

    // Compress images client-side
    const compressed: File[] = [];
    for (const file of toAdd) {
      try {
        const c = await imageCompression(file, {
          maxSizeMB: 0.5,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        });
        compressed.push(new File([c], file.name, { type: c.type }));
      } catch {
        compressed.push(file);
      }
    }

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...compressed],
    }));
  };

  const removeImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // --- Upload images to Supabase Storage ---
  const uploadImages = async (): Promise<string[]> => {
    const supabase = createClient();
    const urls: string[] = [];

    for (const file of form.images) {
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${file.type.split("/")[1] || "jpg"}`;
      const { error } = await supabase.storage
        .from("listing-images")
        .upload(fileName, file, { contentType: file.type });

      if (!error) {
        const { data: urlData } = supabase.storage
          .from("listing-images")
          .getPublicUrl(fileName);
        urls.push(urlData.publicUrl);
      }
    }

    return urls;
  };

  // --- Submit ---
  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");

    try {
      let imageUrls: string[] = [];
      if (form.images.length > 0) {
        setUploading(true);
        imageUrls = await uploadImages();
        setUploading(false);
      }

      const res = await createListing({
        brand: form.brand,
        thickness: form.thickness,
        condition: form.condition,
        size: form.size,
        price: parseInt(form.price, 10),
        description: form.description,
        contact_email: form.contact_email,
        contact_phone: form.contact_phone,
        location: form.location,
        images: imageUrls,
      });

      if (res.success && res.listingId && res.managementToken) {
        setResult({
          listingId: res.listingId,
          managementToken: res.managementToken,
        });
        setStep(4);
      } else {
        setError(res.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyManageLink = () => {
    if (!result) return;
    const url = `${window.location.origin}/manage/${result.managementToken}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- Validation ---
  const canGoStep2 = true; // photos are optional
  const canGoStep3 =
    form.brand !== "" &&
    form.thickness !== "" &&
    form.condition !== "" &&
    form.size !== "" &&
    form.price !== "" &&
    parseInt(form.price, 10) > 0;
  const canSubmit = form.contact_email.includes("@");

  // --- Step indicators ---
  const steps = [
    { num: 1, label: "Photos", icon: Camera },
    { num: 2, label: "Details", icon: Tag },
    { num: 3, label: "Contact", icon: Mail },
  ];

  // --- Success View ---
  if (step === 4 && result) {
    const manageUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/manage/${result.managementToken}`;
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
        >
          <CheckCircle size={40} className="text-white" />
        </div>
        <h1
          className="text-2xl font-bold mb-2"
          style={{ color: "var(--foreground)" }}
        >
          Listing published! 🎉
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          Your wetsuit is now live. Save the link below to manage your listing — mark it as sold, extend, or delete it anytime.
        </p>

        <div
          className="w-full rounded-2xl p-4 mb-4"
          style={{ backgroundColor: "var(--filter-bg)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--muted)" }}>
            Your Management Link
          </p>
          <p className="text-xs break-all font-mono mb-3" style={{ color: "var(--foreground)" }}>
            {manageUrl}
          </p>
          <button
            onClick={copyManageLink}
            className="w-full flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-all duration-200 cursor-pointer"
            style={{
              background: copied
                ? "linear-gradient(135deg, #22c55e, #16a34a)"
                : "linear-gradient(135deg, #0ea5e9, #6366f1)",
            }}
          >
            <Copy size={16} />
            {copied ? "Copied!" : "Copy link"}
          </button>
        </div>

        <button
          onClick={() => router.push("/")}
          className="text-sm font-medium cursor-pointer"
          style={{ color: "var(--accent)" }}
        >
          ← Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Step indicator */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                style={{
                  background:
                    step >= s.num
                      ? "linear-gradient(135deg, #0ea5e9, #6366f1)"
                      : "var(--filter-bg)",
                  color: step >= s.num ? "#fff" : "var(--muted)",
                }}
              >
                {s.num}
              </div>
              {i < steps.length - 1 && (
                <div
                  className="w-8 h-0.5 rounded-full"
                  style={{
                    backgroundColor:
                      step > s.num ? "var(--accent)" : "var(--card-border)",
                  }}
                />
              )}
            </div>
          ))}
        </div>
        <h1
          className="text-xl font-bold text-center"
          style={{ color: "var(--foreground)" }}
        >
          {step === 1 && "Add photos"}
          {step === 2 && "Wetsuit details"}
          {step === 3 && "Contact info"}
        </h1>
        <p
          className="text-sm text-center mt-1"
          style={{ color: "var(--muted)" }}
        >
          {step === 1 && "Upload up to 4 photos (optional)"}
          {step === 2 && "Tell buyers about your wetsuit"}
          {step === 3 && "How should buyers reach you?"}
        </p>
      </div>

      {/* Form content */}
      <div className="flex-1 px-4 pb-32">
        {step === 1 && (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              {form.images.map((file, i) => (
                <div
                  key={i}
                  className="relative aspect-square rounded-2xl overflow-hidden"
                  style={{ backgroundColor: "var(--filter-bg)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Upload ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-white cursor-pointer"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              {form.images.length < 4 && (
                <label
                  className="aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200 border-2 border-dashed"
                  style={{
                    borderColor: "var(--card-border)",
                    color: "var(--muted)",
                  }}
                >
                  <Camera size={28} />
                  <span className="text-xs font-medium">Add photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageSelect}
                  />
                </label>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-5">
            <FieldPills
              label="Brand"
              options={[...BRANDS]}
              value={form.brand}
              onChange={(v) => setForm((p) => ({ ...p, brand: v }))}
            />
            <FieldPills
              label="Thickness"
              options={[...THICKNESSES]}
              value={form.thickness}
              onChange={(v) => setForm((p) => ({ ...p, thickness: v }))}
            />
            <FieldPills
              label="Condition"
              options={[...CONDITIONS]}
              value={form.condition}
              onChange={(v) => setForm((p) => ({ ...p, condition: v }))}
            />
            <FieldPills
              label="Size"
              options={[...SIZES]}
              value={form.size}
              onChange={(v) => setForm((p) => ({ ...p, size: v }))}
            />
            <FieldInput
              label="Price (PLN)"
              type="number"
              placeholder="e.g. 300"
              value={form.price}
              onChange={(v) => setForm((p) => ({ ...p, price: v }))}
            />
            <FieldInput
              label="Location"
              placeholder="e.g. Gdańsk"
              value={form.location}
              onChange={(v) => setForm((p) => ({ ...p, location: v }))}
            />
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--muted)" }}>
                Description
              </label>
              <textarea
                rows={3}
                placeholder="Describe your wetsuit — brand details, how many sessions, any damage..."
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none transition-all duration-200"
                style={{
                  backgroundColor: "var(--filter-bg)",
                  color: "var(--foreground)",
                  border: "1px solid var(--card-border)",
                }}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-5">
            <FieldInput
              label="Email (required)"
              type="email"
              placeholder="your@email.com"
              value={form.contact_email}
              onChange={(v) => setForm((p) => ({ ...p, contact_email: v }))}
            />
            <FieldInput
              label="Phone (optional)"
              type="tel"
              placeholder="+48 123 456 789"
              value={form.contact_phone}
              onChange={(v) => setForm((p) => ({ ...p, contact_phone: v }))}
            />
            {error && (
              <p className="text-sm font-medium" style={{ color: "var(--badge-sold)" }}>
                {error}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Bottom navigation buttons */}
      <div
        className="fixed bottom-16 inset-x-0 px-4 py-3 flex gap-3"
        style={{
          backgroundColor: "var(--background)",
          borderTop: "1px solid var(--card-border)",
        }}
      >
        {step > 1 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="flex items-center justify-center gap-1 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer"
            style={{
              backgroundColor: "var(--filter-bg)",
              color: "var(--foreground)",
            }}
          >
            <ChevronLeft size={16} />
            Back
          </button>
        )}
        <button
          onClick={() => {
            if (step === 1 && canGoStep2) setStep(2);
            else if (step === 2 && canGoStep3) setStep(3);
            else if (step === 3 && canSubmit) handleSubmit();
          }}
          disabled={
            (step === 2 && !canGoStep3) ||
            (step === 3 && !canSubmit) ||
            submitting
          }
          className="flex-1 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-all duration-200 cursor-pointer"
          style={{
            background:
              submitting || (step === 2 && !canGoStep3) || (step === 3 && !canSubmit)
                ? "var(--muted-light)"
                : "linear-gradient(135deg, #0ea5e9, #6366f1)",
            opacity:
              submitting || (step === 2 && !canGoStep3) || (step === 3 && !canSubmit)
                ? 0.6
                : 1,
          }}
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              {uploading ? "Uploading photos..." : "Publishing..."}
            </>
          ) : step === 3 ? (
            <>
              <CheckCircle size={16} />
              Publish Listing
            </>
          ) : (
            <>
              Next
              <ChevronRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// --- Reusable form components ---
function FieldPills({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--muted)" }}>
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className="rounded-full px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer"
            style={{
              backgroundColor: value === opt ? "var(--filter-active-bg)" : "var(--filter-bg)",
              color: value === opt ? "var(--filter-active-text)" : "var(--foreground)",
              boxShadow: value === opt ? "var(--shadow-sm)" : "none",
            }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function FieldInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
}: {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--muted)" }}>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
        style={{
          backgroundColor: "var(--filter-bg)",
          color: "var(--foreground)",
          border: "1px solid var(--card-border)",
        }}
      />
    </div>
  );
}
