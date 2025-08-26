'use client';

import { ReactNode, useState, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import { supabase } from '@/utils/supabase/client'; // ✅ import the instance

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: DashboardLayoutProps) {
  const { data: session } = useSession();

  const [learners, setLearners] = useState<any[]>([]);
  const [activeLearner, setActiveLearner] = useState<any>(null);

  useEffect(() => {
    if (!session?.user) return;

    const loadLearners = async () => {
      const { data, error } = await supabase
        .from('ChildProfile')
        .select('*')
        .eq('userId', session.user.id);

      if (error) console.error(error);
      else {
        setLearners(data || []);
        setActiveLearner(data?.[0] || null); // default to first learner
      }
    };

    loadLearners();
  }, [session?.user]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-indigo-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">BrightLeap Dashboard</h1>

        <nav className="flex gap-4 items-center">
          <Link href="/dashboard">Home</Link>
          <Link href="/dashboard/parent">Parent</Link>
          {activeLearner && (
            <Link href={`/dashboard/learner/${activeLearner.id}`}>Learner</Link>
          )}
        </nav>

        <div className="flex gap-4 items-center">
          <span>{session?.user?.email}</span>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="bg-white p-3 border-b flex gap-2 items-center">
        <span className="font-semibold">Switch Learner:</span>
        {learners.map((learner) => (
          <button
            key={learner.id}
            onClick={() => setActiveLearner(learner)}
            className={`px-3 py-1 rounded ${
              learner.id === activeLearner?.id
                ? 'bg-indigo-500 text-white'
                : 'bg-gray-200'
            }`}
          >
            {learner.name}
          </button>
        ))}
      </div>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
