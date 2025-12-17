import { redirect } from "next/navigation";

export default function DashboardPage() {
  // Redirect to root since dashboard is now the main page
  redirect("/");
}
