'use client'

import { useAuth } from '../contexts/AuthContext'
import AuthPage from '../components/AuthPage'
import ChatBox from '../components/ChatBox'
import { LogOut } from 'lucide-react'

export default function Home() {
  const { user, logout, isLoading } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 animate-gradient flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  console.log(user, 'Rimshaiiiii')

  if (!user) {
    return <AuthPage />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 animate-gradient relative">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-400/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,theme(colors.purple.400/0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,theme(colors.pink.400/0.3),transparent_50%)]"></div>
      
      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 px-4 py-2 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl flex items-center gap-2 z-10"
      >
        <LogOut size={18} />
        Logout
      </button>
      
      {/* Welcome Message */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg z-10">
        <p className="text-gray-700 font-medium">Welcome, {user.name}!</p>
      </div>
      
      <ChatBox />
    </div>
  )
}
