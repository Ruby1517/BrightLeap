'use client';
import { signIn } from 'next-auth/react';

export default function GoogleSignInButton() {
  return (
    <button
      onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
      className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 py-2 px-4 rounded-lg shadow-sm transition cursor-pointer"
    >
      <img
        src="https://cdn4.iconfinder.com/data/icons/logos-brands-7/512/google_logo-google_icongoogle-1024.png"
        alt="Google"
        className="w-5 h-5"
      />
      <span className="text-gray-700">Continue with Google</span>
    </button>
  );
}