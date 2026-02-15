'use client'

import ChatList from '@/Components/ChatList'
import ChatWindow from '@/Components/ChatWindow'
import { useState } from 'react'

export default function MessagesPage() {

    const [users, setUsers] = useState([
        { id: 1, name: 'Phyne', lastMessage: 'Hey there!' },
        { id: 2, name: 'Piyush', lastMessage: 'Let’s talk tomorrow' },
        { id: 3, name: 'Nephy', lastMessage: 'Thanks 👍' },
    ])
    const [selectedUser, setSelectedUser] = useState(null)

    const updateLastMessage = (userId, text) => {
        setUsers(prev =>
            prev.map(user =>
                user.id === userId
                    ? { ...user, lastMessage: text }
                    : user
            )
        )
    }

    return (
        <div className="h-screen flex bg-gray-900">
            {/* Left Sidebar */}
            <ChatList
                users={users}
                onSelectUser={setSelectedUser}
            />

            {/* Chat Area */}
            <ChatWindow selectedUser={selectedUser} onSendMessage={updateLastMessage} />

        </div>
    )
}
