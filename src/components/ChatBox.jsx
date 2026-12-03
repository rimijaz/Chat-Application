'use client'

import { useState } from 'react'
import { MessageCircle, Send, X, ArrowLeft, Maximize2, Minimize2 } from 'lucide-react'
import ChatList from './ChatList'
import FullChatView from './FullChatView'

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const handleChatSelect = (user) => {
    setSelectedUser(user)
  }

  const handleBackToList = () => {
    setSelectedUser(null)
  }

  const handleClose = () => {
    setIsOpen(false)
    setSelectedUser(null)
  }

  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
    setSelectedUser(null)
  }

  return (
    <div className={`fixed bottom-4 right-4 z-50 ${isExpanded ? 'inset-4 bottom-4 right-4' : ''}`}>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full p-4 shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden transition-all duration-300 ${
          isExpanded 
            ? 'w-full h-full' 
            : 'w-96 h-[500px]'
        }`}>
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-5 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-3">
              {selectedUser && (
                <button
                  onClick={handleBackToList}
                  className="hover:bg-white/20 rounded-full p-2 transition-all duration-200"
                >
                  <ArrowLeft size={18} />
                </button>
              )}
              <div>
                <h3 className="font-bold text-lg">
                  {selectedUser ? selectedUser.name : 'Messages'}
                </h3>
                <p className="text-xs opacity-90">
                  {selectedUser 
                    ? (selectedUser.isOnline ? 'Active now' : 'Offline')
                    : 'Your conversations'
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleExpand}
                className="hover:bg-white/20 rounded-full p-2 transition-all duration-200"
              >
                {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <button
                onClick={handleClose}
                className="hover:bg-white/20 rounded-full p-2 transition-all duration-200"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Content */}
          {selectedUser ? (
            <FullChatView user={selectedUser} onBack={handleBackToList} />
          ) : (
            <ChatList onChatSelect={handleChatSelect} />
          )}
        </div>
      )}
    </div>
  )
}
