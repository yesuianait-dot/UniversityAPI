"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// links: [href, текст, icon]
export default function NavLinks({ links, label = "Үндсэн цэс", className }) {
  const pathname = usePathname() ?? "";

  return (
    <nav aria-label={label} className={className}>
      {links.map(([href, text, icon]) => (
        <Link
          key={href}
          href={href}
          aria-current={
            pathname === href || pathname.startsWith(href + "/") ? "page" : undefined
          }
        >
          {/* Icon-ийн span үргэлж байна: server/browser-ийн бүтэц адил болно */}
          <span className="nav-icon" aria-hidden="true" suppressHydrationWarning>
            {icon}
          </span>
          {text}
        </Link>
      ))}
    </nav>
  );
}