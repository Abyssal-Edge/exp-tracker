"use client";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";

type Props = { uid: string };

export default function ExpenseForm({ uid }: Props) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "users", uid, "expenses"), {
        amount: Number(amount),
        category,
        note,
        date,
        createdAt: serverTimestamp(),
      });
      setAmount(""); setNote("");
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="card">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          <input value={amount} onChange={e=>setAmount(e.target.value)} type="number" placeholder="Amount" required className="rounded-md border px-3 py-2 focus:ring-2 focus:ring-blue-200 transition" />
          <select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-md border px-3 py-2 focus:ring-2 focus:ring-blue-200 transition">
            <option>Food</option><option>Travel</option><option>Shopping</option><option>Bills</option><option>Other</option>
          </select>
          <input value={date} onChange={e=>setDate(e.target.value)} type="date" className="rounded-md border px-3 py-2 focus:ring-2 focus:ring-blue-200 transition" />
          <input value={note} onChange={e=>setNote(e.target.value)} placeholder="Note" className="rounded-md border px-3 py-2 focus:ring-2 focus:ring-blue-200 transition" />
          <button disabled={loading} className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-colors w-full md:w-auto">
            {loading ? "Adding..." : "Add Expense"}
          </button>
        </form>
      </div>
  );
}
