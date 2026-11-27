"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks({ links, label = "Үндсэн цэс", className }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={className}>
      {links.map(([href, text]) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname.startsWith(href) ? "page" : undefined}
        >
          {text}
        </Link>
      ))}
    </nav>
  );
}
