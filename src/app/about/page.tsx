import { Waves, Heart, Shield, Recycle } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden px-4 py-8">
      {/* Hero */}
      <div className="flex flex-col items-center text-center mb-8">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{
            background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
          }}
        >
          <Waves size={32} className="text-white" strokeWidth={2} />
        </div>
        <h1
          className="text-3xl font-bold tracking-tight mb-2"
          style={{ color: "var(--foreground)" }}
        >
          re:wet
        </h1>
        <p className="text-base max-w-sm" style={{ color: "var(--muted)" }}>
          The frictionless marketplace for buying and selling used wetsuits. No accounts, no fees, no hassle.
        </p>
      </div>

      {/* Features */}
      <div className="flex flex-col gap-4 mb-8">
        <FeatureCard
          icon={<Shield size={24} style={{ color: "#0ea5e9" }} />}
          title="No Accounts Needed"
          description="Sell your wetsuit without creating an account. We send you a private link to manage your listing — that's it."
        />
        <FeatureCard
          icon={<Recycle size={24} style={{ color: "#22c55e" }} />}
          title="Give Gear a Second Life"
          description="Every wetsuit reused is one less in the landfill. Help the planet and the watersports community."
        />
        <FeatureCard
          icon={<Heart size={24} style={{ color: "#ec4899" }} />}
          title="Community Supported"
          description="re:wet is free to use. If you'd like to support the project, consider buying us a coffee ☕"
        />
      </div>

      {/* How it works */}
      <div className="mb-8">
        <h2
          className="text-lg font-bold mb-4"
          style={{ color: "var(--foreground)" }}
        >
          How it works
        </h2>
        <div className="flex flex-col gap-3">
          {[
            { step: "1", text: "Snap a few photos of your wetsuit" },
            { step: "2", text: "Fill in the specs — brand, thickness, size, price" },
            { step: "3", text: "Add your email so buyers can reach you" },
            { step: "4", text: "Done! Manage your listing via a private link" },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-3 rounded-xl px-4 py-3"
              style={{ backgroundColor: "var(--filter-bg)" }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                }}
              >
                {item.step}
              </div>
              <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-auto pt-4">
        <p className="text-xs" style={{ color: "var(--muted-light)" }}>
          Made with 🌊 for the watersports community
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--muted-light)" }}>
          © {new Date().getFullYear()} re:wet
        </p>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--card-border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-0.5">{icon}</div>
        <div>
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--foreground)" }}>
            {title}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
