'use client'

import { User } from 'lucide-react'

export default function ChatList({ onChatSelect }) {
  const chatUsers = [
    {
      id: '1',
      name: 'Ahmed Khan',
      lastMessage: 'Hey, how are you doing?',
      timestamp: '2 min ago',
      // profileImage: '/api/placeholder/40/40',
      isOnline: true,
      unreadCount: 2
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      lastMessage: 'Thanks for the help!',
      timestamp: '15 min ago',
      isOnline: true,
      unreadCount: 0
    },
    {
      id: '3',
      name: 'Muhammad Ali',
      lastMessage: 'See you tomorrow',
      timestamp: '1 hour ago',
      // profileImage: '/api/placeholder/40/40',
      isOnline: false,
      unreadCount: 1
    },
    {
      id: '4',
      name: 'Fatima Sheikh',
      lastMessage: 'Can you send me the files?',
      timestamp: '2 hours ago',
      isOnline: false,
      unreadCount: 0
    },
    {
      id: '5',
      name: 'Bilal Ahmed',
      lastMessage: 'Great work today!',
      timestamp: 'Yesterday',
      // profileImage: '/api/placeholder/40/40',
      isOnline: false,
      unreadCount: 3
    },
    {
      id: '6',
      name: 'Ayesha Khan',
      lastMessage: 'Let\'s discuss this in our next meeting',
      timestamp: 'Yesterday',
      isOnline: true,
      unreadCount: 0
    }
  ]

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-4">
        <div className="space-y-2">
          {chatUsers.map((user) => (
            <div
              key={user.id}
              onClick={() => onChatSelect(user)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 border border-transparent hover:border-gray-200"
            >
              {/* Profile Image */}
              <div className="relative">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <User size={20} className="text-white" />
                  </div>
                )}
                {/* Online Indicator */}
                {user.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>

              {/* Chat Info */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h5 className="font-semibold text-sm text-gray-900 truncate">
                    {user.name}
                  </h5>
                  <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                    {user.timestamp}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600 truncate">
                    {user.lastMessage}
                  </p>
                  {user.unreadCount && user.unreadCount > 0 && (
                    <span className="ml-2 bg-blue-600 text-white text-xs rounded-full px-2 py-0.5 min-w-[20px] text-center flex-shrink-0">
                      {user.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
