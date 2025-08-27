"use client";
import { auth, provider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import Link from "next/link";
import { useAuthState } from "react-firebase-hooks/auth";

export default function HomePage() {
  const [user, loading] = useAuthState(auth);
  const signIn = async () => { await signInWithPopup(auth, provider); };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight drop-shadow-sm">Welcome to Expense Tracker</h1>
        <p className="text-lg md:text-xl text-secondary mb-6 max-w-xl mx-auto">Effortlessly track your spending, analyze your habits, and take control of your finances with beautiful charts and simple forms.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <div className="bg-white rounded-xl shadow p-4 w-64 flex flex-col items-center">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mb-2 text-blue-600"><path d="M12 3v18m9-9H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <span className="font-semibold text-gray-800">Add Expenses Instantly</span>
            <span className="text-sm text-secondary">Quick, intuitive forms for every purchase.</span>
          </div>
          <div className="bg-white rounded-xl shadow p-4 w-64 flex flex-col items-center">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mb-2 text-blue-600"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <span className="font-semibold text-gray-800">Visualize Spending</span>
            <span className="text-sm text-secondary">See where your money goes with clear charts.</span>
          </div>
          <div className="bg-white rounded-xl shadow p-4 w-64 flex flex-col items-center">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mb-2 text-blue-600"><rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2"/><path d="M8 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <span className="font-semibold text-gray-800">Secure & Private</span>
            <span className="text-sm text-secondary">Your data is protected and only yours.</span>
          </div>
        </div>
      </div>
      <div className="w-full max-w-md">
        <div className="card">
          {loading ? (
            <p className="text-center text-secondary">Loading…</p>
          ) : user ? (
            <div className="flex flex-col items-center gap-3">
              <span className="text-gray-700">Signed in as <strong>{user.displayName ?? user.email}</strong></span>
              <Link className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold shadow hover:bg-blue-700 transition-colors" href="/dashboard">Go to Dashboard</Link>
            </div>
          ) : (
            <button onClick={signIn} className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-colors w-full">
              Sign in with Google
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
