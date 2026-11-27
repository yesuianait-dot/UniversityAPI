import Link from "next/link";
import NavLinks from "./NavLinks";
import UserInfo from "./UserInfo";

const MAIN_LINKS = [
  ["/dashboard", "Dashboard"],
  ["/courses", "Courses"],
  ["/students", "Students"],
  ["/reports", "Reports"]
];

// Server Component: статик бүтэц. Интерактив хэсэг (NavLinks, UserInfo) нь Client Component.
export default function Header() {
  return (
    <header className="site-header">
      <Link href="/dashboard" className="brand">Хичээлийн удирдлага</Link>
      <NavLinks links={MAIN_LINKS} />
      <UserInfo />
    </header>
  );
}
