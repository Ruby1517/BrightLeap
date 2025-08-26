
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Learner {
  id: string;
  displayName: string;
  grade: number;
  age: number;
}

export default function DashboardPage() {
  const [learners, setLearners] = useState<Learner[]>([]);
  const router = useRouter();

  useEffect(() => {
    async function fetchLearners() {
      const res = await fetch("/api/learners");
      const data = await res.json();
      setLearners(data);
    }
    fetchLearners();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select a Learner</h1>
      <div className="grid grid-cols-2 gap-4">
        {learners.map((learner) => (
          <div
            key={learner.id}
            className="p-4 border rounded-lg shadow hover:bg-gray-100 cursor-pointer"
            onClick={() => router.push(`/dashboard/learner/${learner.id}`)}
          >
            <h2 className="text-xl font-semibold">{learner.displayName}</h2>
            <p className="text-sm text-gray-600">
              Grade {learner.grade}, Age {learner.age}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

