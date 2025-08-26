'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

type SignupFormProps = {
  role: 'teacher' | 'parent'
}

export default function SignupForm({ role }: SignupFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      })
      if (res.ok) {
        router.push('/auth/signin')
      } else {
        console.error('Signup failed')
      }
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 shadow-md rounded-lg bg-white">
      <h2 className="text-2xl font-semibold mb-4 capitalize">
        {role} Signup
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Sign up as {role}
        </button>
      </form>

      <div className="my-4 text-center">— or —</div>

      <button
        onClick={() => signIn('google', { callbackUrl: '/' })}
        className="w-full border py-2 rounded flex items-center justify-center gap-2"
      >
        <img
          src="https://developers.google.com/identity/images/g-logo.png"
          alt="Google"
          className="w-5 h-5"
        />
        Continue with Google
      </button>
    </div>
  )
}
