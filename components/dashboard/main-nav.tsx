"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SignOut } from "@/components/auth/sign-out";
import { User } from "lucide-react";

const links = [
  { href: "/dashboard/resume-ai", label: "Resume AI" },
  { href: "/dashboard/workspace", label: "Workspace" },
  { href: "/dashboard/business", label: "Guuday Business" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/profile", label: "Profile", icon: User },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400 px-3 py-2 rounded-md",
              pathname === link.href || pathname.startsWith(link.href)
                ? "text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 font-semibold"
                : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800"
            )}
          >
            {Icon && <Icon className="h-4 w-4" />}
            <span>{link.label}</span>
          </Link>
        );
      })}
      <div className="md:ml-4">
        <SignOut />
      </div>
    </nav>
  );
}
