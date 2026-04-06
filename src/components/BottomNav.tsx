"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusCircle, Info } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/sell", label: "Sell", icon: PlusCircle },
  { href: "/about", label: "About", icon: Info },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 border-t"
      style={{
        backgroundColor: "var(--nav-bg)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderColor: "var(--card-border)",
      }}
    >
      <div className="mx-auto flex max-w-lg items-center justify-around h-16">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-0.5 px-4 py-2 transition-colors duration-200"
              style={{
                color: isActive ? "var(--accent)" : "var(--muted)",
              }}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.4 : 1.8}
                className="transition-transform duration-200"
                style={{
                  transform: isActive ? "scale(1.1)" : "scale(1)",
                }}
              />
              <span
                className="text-[11px] font-medium leading-none"
                style={{
                  fontWeight: isActive ? 600 : 500,
                }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
