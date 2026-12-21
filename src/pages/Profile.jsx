import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import api from '../api/axios'
import useAuthStore from '../pages/authStore'

function Profile() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const logout = useAuthStore((state) => state.logout)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [bio, setBio] = useState('')
  const [image, setImage] = useState('')

  const { data, isLoading, isError } = useQuery({
    queryKey: ['user'],

    queryFn: async () => {
      const response = await api.get('/user')
      return response.data.user
    },

  })

  useEffect(() => {
  if (data) {
    setUsername(data.username || '')
    setEmail(data.email || '')
    setBio(data.bio || '')
    setImage(data.image || '')
  }
}, [data])

 
  const updateMutation = useMutation({
    mutationFn: async () => {
      const response = await api.put('/user', {
        user: {
          username,
          email,
          bio,
          image,
        },
      })

      return response.data.user
    },

    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['user'], updatedUser)
      alert('Профиль успешно обновлён!')
    },

    onError: () => {
      alert('Ошибка при изменении профиля')
    },
  })

  if (isLoading) {
    return <h2 className="text-center mt-20">Загрузка...</h2>
  }

  if (isError || !data) {
    return (
      <div className="text-center mt-20">
        <p>Не удалось загрузить профиль</p>
        <button
          onClick={() => {
            logout()
            navigate('/login')
          }}
          className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Вернуться ко входу
        </button>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateMutation.mutate()
  }

  const handleLogout = () => {
    logout()
    queryClient.clear()
    navigate('/login')
  }

  return (
    <div className="min-h-screen p-5">

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold">
            Личный кабинет
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Выйти
          </button>

        </div>

        <div className="text-center mb-6">

          <img
            src={data.image || 'https://placehold.co/100x100'}
            alt="Avatar"
            className="w-24 h-24 rounded-full mx-auto object-cover"
          />

          <h2 className="text-xl font-bold mt-3">
            {data.username}
          </h2>

          <p className="text-gray-500">{data.email}</p>

        </div>

        <h2 className="text-xl font-bold mb-4">
          Редактировать профиль
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Имя пользователя"
            defaultValue={data.username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded-lg"
            type="email"
            placeholder="Email"
            defaultValue={data.email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="О себе"
            defaultValue={data.bio || ''}
            onChange={(e) => setBio(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Ссылка на фото"
            defaultValue={data.image || ''}
            onChange={(e) => setImage(e.target.value)}
          />

          <button
            disabled={updateMutation.isPending}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {updateMutation.isPending
              ? 'Сохраняем...'
              : 'Сохранить изменения'}
          </button>

        </form>

      </div>

    </div>
  )
}

export default Profile