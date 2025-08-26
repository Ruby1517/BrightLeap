
'use client';

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function SelectProfile() {
  const { data: session } = useSession();
  const router = useRouter();
  const [profiles, setProfiles] = useState<any[]>([]);

  useEffect(() => {
    // Fetch children from API
    const fetchProfiles = async () => {
      const res = await fetch("/api/children");
      const data = await res.json();
      setProfiles(data);
    };
    fetchProfiles();
  }, []);

  const handleSelect = (childId: string) => {
    localStorage.setItem("activeChild", childId);
    router.push("/dashboard/learner");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Who’s learning today?</h1>
      <div className="flex gap-6">
        {profiles.map((child) => (
          <button
            key={child.id}
            onClick={() => handleSelect(child.id)}
            className="flex flex-col items-center"
          >
            <img
              src={child.avatarUrl || "/default-avatar.png"}
              alt={child.name}
              className="w-24 h-24 rounded-full border-2 border-indigo-600"
            />
            <span className="mt-2">{child.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}


