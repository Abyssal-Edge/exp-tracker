"use client";
import Link from "next/link";
import Image from "next/image";
import { auth } from "@/lib/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { signOut } from "firebase/auth";

export default function Navbar() {
  const [user] = useAuthState(auth);
  const getInitials = (name?: string) => {
    if (!name) return "U";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase();
  };
  return (
    <nav className="w-full sticky top-0 z-10 bg-white/80 backdrop-blur shadow-md rounded-b-xl">
      <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight text-gray-800 hover:text-blue-600 transition-colors">Expense Tracker</Link>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-medium text-gray-700 hover:text-blue-500 transition-colors">Dashboard</Link>
          <Link href="/profile" className="text-sm font-medium text-gray-700 hover:text-blue-500 transition-colors">Profile</Link>
          {user && (
            <div className="flex items-center gap-2">
              {user.photoURL ? (
                <Image src={user.photoURL} alt="avatar" width={32} height={32} className="w-8 h-8 rounded-full border border-gray-300 shadow" />
              ) : (
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold border border-gray-300 shadow">{getInitials(user.displayName ?? undefined)}</span>
              )}
              <button onClick={() => signOut(auth)} className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-sm font-medium hover:bg-blue-50 hover:border-blue-300 transition-colors shadow-sm">
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
