'use client';
import { useRouter } from 'next/navigation';

export default function SelectRole() {
  const router = useRouter();

  const handleSelectRole = (role: 'LEARNER' | 'PARENT' | 'TEACHER') => {
    router.push(`/auth/signup/${role.toLowerCase()}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-indigo-600 mb-6">Select Your Role</h2>
        <div className="space-y-4">
          <button
            onClick={() => handleSelectRole('LEARNER')}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            I am a Learner
          </button>
          <button
            onClick={() => handleSelectRole('PARENT')}
            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            I am a Parent
          </button>
          <button
            onClick={() => handleSelectRole('TEACHER')}
            className="w-full py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition"
          >
            I am a Teacher
          </button>
        </div>
      </div>
    </div>
  );
}
