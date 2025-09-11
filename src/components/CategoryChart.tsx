"use client";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryChart({ uid }: { uid: string }) {
  const [data, setData] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users", uid, "expenses"), (snap) => {
      const sums: Record<string, number> = {};
      snap.forEach((d) => {
        const data = d.data() as { amount?: number|string; category?: string };
        if (data.category) {
          sums[data.category] = (sums[data.category] || 0) + Number(data.amount || 0);
        }
      });
      setData(sums);
      setLoading(false);
    });
    return () => { setLoading(true); unsub(); };
  }, [uid]);

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 mb-3">Spending by Category</h3>
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <svg className="animate-spin h-8 w-8 text-blue-600" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        </div>
      ) : Object.keys(data).length > 0 ? (
        <Pie data={{ labels: Object.keys(data), datasets: [{ data: Object.values(data), backgroundColor: ["#2563eb", "#22c55e", "#f59e42", "#e11d48", "#64748b"] }] }} />
      ) : (
        <div className="text-secondary text-center py-8 animate-pulse">No spending data yet. Add expenses to see your chart!</div>
      )}
    </div>
  );
}
