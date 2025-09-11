"use client";
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { formatCurrency } from "@/lib/utils";

type Expense = {
  id: string;
  amount: number;
  category: string;
  date: string;
  note?: string;
};

export default function ExpenseList({ uid }: { uid: string }) {
  const [items, setItems] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "users", uid, "expenses"), orderBy("createdAt"));
    const unsub = onSnapshot(q, (snap) => {
      const list: Expense[] = [];
      snap.forEach((d) => {
        const data = d.data() as Omit<Expense, 'id'>;
        list.push({ id: d.id, ...data });
      });
      setItems(list);
      setLoading(false);
    });
    return () => { setLoading(true); unsub(); };
  }, [uid]);

  const remove = async (id: string) => {
    await deleteDoc(doc(db, "users", uid, "expenses", id));
  };

  const total = items.reduce((s, i) => s + Number(i.amount || 0), 0);

  // Simple category icon mapping
  const categoryIcon = (cat: string) => {
    switch (cat) {
      case "Food": return <span title="Food" className="inline-block mr-1">🍔</span>;
      case "Travel": return <span title="Travel" className="inline-block mr-1">✈️</span>;
      case "Shopping": return <span title="Shopping" className="inline-block mr-1">🛍️</span>;
      case "Bills": return <span title="Bills" className="inline-block mr-1">💡</span>;
      default: return <span title="Other" className="inline-block mr-1">📝</span>;
    }
  };
// ...existing code...

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-gray-900">Expenses</h3>
        <div className="text-base text-secondary">Total: <strong className="text-blue-600">{formatCurrency(total)}</strong></div>
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <svg className="animate-spin h-8 w-8 text-blue-600" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 text-left">Date</th>
                <th className="p-2 text-left">Category</th>
                <th className="p-2 text-right">Amount</th>
                <th className="p-2 text-left">Note</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id} className="border-t hover:bg-blue-50 transition-colors">
                  <td className="p-2">{format(new Date(i.date), "dd-MMM-yyyy")}</td>
                  <td className="p-2 flex items-center">{categoryIcon(i.category)}{i.category}</td>
                  <td className="p-2 text-right font-semibold text-gray-900">{formatCurrency(i.amount)}</td>
                  <td className="p-2 text-secondary">{i.note}</td>
                  <td className="p-2 text-center">
                    <button onClick={() => remove(i.id)} className="px-2 py-1 rounded bg-red-50 text-red-600 font-medium hover:bg-red-100 transition-colors">Delete</button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan={5} className="p-6 text-center text-secondary animate-pulse">No expenses yet. Start by adding your first expense!</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
