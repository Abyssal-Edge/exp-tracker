"use client";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import Image from "next/image";

export default function ProfilePage() {
  const [user] = useAuthState(auth);
  if (!user) return (
    <div className="card text-center py-12">
      <h2 className="text-xl font-bold mb-2">Profile</h2>
      <p className="text-secondary">You must be signed in to view your profile.</p>
    </div>
  );
  return (
    <div className="card max-w-md mx-auto mt-12">
      <h2 className="text-2xl font-bold mb-4 text-center">Profile</h2>
      <div className="flex flex-col items-center gap-4">
        {user.photoURL ? (
          <Image src={user.photoURL} alt="avatar" width={80} height={80} className="w-20 h-20 rounded-full border border-gray-300 shadow" />
        ) : (
          <span className="w-20 h-20 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 text-3xl font-bold border border-gray-300 shadow">
            {user.displayName ? user.displayName[0] : "U"}
          </span>
        )}
        <div className="text-lg font-semibold">{user.displayName ?? user.email}</div>
        <div className="text-secondary text-sm">{user.email}</div>
      </div>
    </div>
  );
}
