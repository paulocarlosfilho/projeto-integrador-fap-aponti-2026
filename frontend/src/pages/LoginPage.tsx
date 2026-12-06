import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ApiError } from '../api/http'
import { useAuth } from '../auth/useAuth'
import { btnPrimary, cardClass, inputClass, labelClass } from '../components/ui'
import { errorMessage } from '../utils'

export default function LoginPage() {
  const { user, login, register } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/projetos" replace />

  const isLogin = mode === 'login'

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      if (isLogin) await login(email, password)
      else await register(name, email, password)
      navigate('/projetos')
    } catch (err) {
      if (isLogin && err instanceof ApiError && err.status === 401) {
        setError('E-mail ou senha inválidos.')
      } else {
        setError(errorMessage(err))
      }
    } finally {
      setLoading(false)
    }
  }

  function toggleMode() {
    setMode(isLogin ? 'register' : 'login')
    setError(null)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form onSubmit={handleSubmit} className={`${cardClass} w-full max-w-sm p-6 shadow-sm`}>
        <h1 className="text-xl font-bold">Terabits</h1>
        <p className="mb-5 text-xs text-slate-500">Plataforma de Deploy</p>

        {!isLogin && (
          <>
            <label className={labelClass} htmlFor="name">Nome</label>
            <input
              id="name"
              className={`${inputClass} mb-3`}
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
            />
          </>
        )}

        <label className={labelClass} htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          className={`${inputClass} mb-3`}
          placeholder="voce@terabits.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className={labelClass} htmlFor="password">Senha</label>
        <input
          id="password"
          type="password"
          className={`${inputClass} mb-3`}
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={isLogin ? undefined : 6}
        />

        {error && <p className="mb-3 text-xs text-red-600">{error}</p>}

        <button type="submit" className={`${btnPrimary} w-full`} disabled={loading}>
          {loading ? 'Aguarde...' : isLogin ? 'Entrar' : 'Criar conta'}
        </button>

        <button
          type="button"
          className="mt-4 w-full text-center text-xs text-blue-700 hover:underline"
          onClick={toggleMode}
        >
          {isLogin ? 'Ainda não tem conta? Criar conta' : 'Já tem conta? Entrar'}
        </button>
      </form>
    </div>
  )
}