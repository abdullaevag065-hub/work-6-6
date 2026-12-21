import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import api from '../api/axios'
import useAuthStore from '../pages/authStore'

function Register() {
  const navigate = useNavigate()
  const setToken = useAuthStore((state) => state.setToken)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await api.post('/users', {
        user: {
          username,
          email,
          password,
        },
      })

      return response.data
    },

    onSuccess: (data) => {
      setToken(data.user.token)
      navigate('/profile')
    },

    onError: (error) => {
      setError(
        Object.values(error.response?.data?.errors || {})
          .flat()
          .join(', ') || 'Ошибка регистрации'
      )
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!username || !email || !password) {
      setError('Заполните все поля')
      return
    }

    if (!email.includes('@')) {
      setError('Введите правильный email')
      return
    }

    if (password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов')
      return
    }

    mutation.mutate()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">
          Регистрация
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Создайте новый аккаунт
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="w-full border p-3 rounded-lg"
            type="text"
            placeholder="Имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded-lg"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded-lg"
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            disabled={mutation.isPending}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {mutation.isPending ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>

        </form>

        <p className="text-center mt-5">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="text-blue-600">
            Войти
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register