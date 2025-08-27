"use client";
import { auth } from "@/lib/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { redirect } from "next/navigation";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import CategoryChart from "@/components/CategoryChart";
import MonthlyOverview from "@/components/MonthlyOverview";
import WeeklyOverview from "@/components/WeeklyOverview";

export default function DashboardPage() {
  const [user, loading] = useAuthState(auth);
  if (!loading && !user) redirect("/");
  if (!user) return null;

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h2>
  <WeeklyOverview uid={user.uid} />
  <MonthlyOverview uid={user.uid} />
      <div className="bg-white/90 rounded-2xl shadow-lg p-6 border border-gray-100">
        <ExpenseForm uid={user.uid} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/90 rounded-2xl shadow-lg p-6 border border-gray-100">
          <ExpenseList uid={user.uid} />
        </div>
        <div className="bg-white/90 rounded-2xl shadow-lg p-6 border border-gray-100">
          <CategoryChart uid={user.uid} />
        </div>
      </div>
    </section>
  );
}
