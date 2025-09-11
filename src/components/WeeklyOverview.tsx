"use client";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatCurrency } from "@/lib/utils";
import { format, startOfWeek, endOfWeek } from "date-fns";

export default function WeeklyOverview({ uid }: { uid: string }) {
  type Expense = { amount?: number|string; category?: string };
  const [expenses, setExpenses] = useState<Array<Expense>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    const weekStart = startOfWeek(now, { weekStartsOn: 1 }); // Monday
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 });
    const q = query(
      collection(db, "users", uid, "expenses"),
      where("date", ">=", format(weekStart, "yyyy-MM-dd")),
      where("date", "<=", format(weekEnd, "yyyy-MM-dd"))
    );
    const unsub = onSnapshot(q, (snap) => {
  const list: Expense[] = [];
  snap.forEach((d) => list.push(d.data() as Expense));
  setExpenses(list);
      setLoading(false);
    });
    return () => { setLoading(true); unsub(); };
  }, [uid]);

  const total = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const byCategory: Record<string, number> = {};
  expenses.forEach(e => {
    if (e.category) {
      byCategory[e.category] = (byCategory[e.category] || 0) + Number(e.amount || 0);
    }
  });
  const topCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <div className="card mb-8">
  <h3 className="text-xl font-bold text-gray-900 mb-2">This Week&apos;s Overview</h3>
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <svg className="animate-spin h-8 w-8 text-blue-600" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        </div>
      ) : (
        <>
          <div className="text-2xl font-extrabold text-blue-700 mb-2">{formatCurrency(total)}</div>
          <div className="text-secondary mb-4">Total spent from {format(startOfWeek(new Date(), { weekStartsOn: 1 }), "dd MMM")} to {format(endOfWeek(new Date(), { weekStartsOn: 1 }), "dd MMM yyyy")}</div>
          <div className="flex flex-wrap gap-4">
            {topCategories.length > 0 ? topCategories.map(([cat, amt]) => (
              <div key={cat} className="bg-blue-50 rounded-lg px-4 py-2 text-blue-900 font-semibold shadow">
                {cat}: {formatCurrency(amt)}
              </div>
            )) : <div className="text-secondary">No expenses yet this week.</div>}
          </div>
        </>
      )}
    </div>
  );
}
