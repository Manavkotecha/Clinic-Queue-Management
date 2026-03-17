"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/authcontext";

interface NavLink {
  href: string;
  label: string;
}

const roleLinks: Record<string, NavLink[]> = {
  admin: [
    { href: "/dashboard/admin", label: "Dashboard" },
    { href: "/dashboard/admin/users", label: "Users" },
    { href: "/dashboard/admin/users/create", label: "Create User" },
  ],
  patient: [
    { href: "/dashboard/patient", label: "Appointments" },
    { href: "/dashboard/patient/prescriptions", label: "Prescriptions" },
    { href: "/dashboard/patient/reports", label: "Reports" },
  ],
  receptionist: [
    { href: "/dashboard/receptionist", label: "Queue" },
  ],
  doctor: [
    { href: "/dashboard/doctor", label: "Queue" },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  if (!user) return null;

  const links = roleLinks[user.role] || [];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav className="navbar">
      <Link href={`/dashboard/${user.role}`} className="navbar-brand">
         CMS — {user.clinicName}
      </Link>
      <div className="navbar-links">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`navbar-link ${pathname === l.href ? "active" : ""}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className="navbar-user">
        <span>
          <span className={`badge badge-${user.role}`}>{user.role}</span>
          {" "}{user.name}
        </span>
        <button className="btn btn-outline btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
