'use client'

import MessageInput from './MessageInput'
import { useState } from 'react'

export default function ChatWindow({ selectedUser, onSendMessage }) {
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hello!', sender: 'other' },
        { id: 2, text: 'Hi, how are you?', sender: 'me' },
    ])

    if (!selectedUser) {
        return (
            <div className="flex-1 d-flex align-items-center justify-content-center text-secondary">
                Select a conversation
            </div>
        )
    }

    const sendMessage = (text) => {
        const newMessage = { id: Date.now(), text, sender: 'me' }
        setMessages(prev => [...prev, newMessage])
        onSendMessage(selectedUser.id, text)
    }

    return (
        <div className="flex-1 d-flex flex-column bg-dark text-white">
            {/* Header */}
            <div className="p-3 border-bottom fs-3 fw-semibold">
                {selectedUser.name}
            </div>

            {/* Messages */}
            <div className="flex-grow-1 p-3 overflow-auto">
                {messages.map(msg => (
                    <div
                        key={msg.id}
                        className={`mb-2 p-2 rounded fs-5 ${msg.sender === 'me'
                                ? 'ms-auto bg-primary text-white'
                                : 'bg-secondary text-white'
                            }`}
                        style={{ maxWidth: '300px' }}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>

            {/* Input */}
            <MessageInput onSend={sendMessage} />
        </div>
    )
}




























// 'use client'

// import MessageInput from './MessageInput'
// import { useState } from 'react'

// export default function ChatWindow({ selectedUser }) {
//     const [messages, setMessages] = useState([
//         { id: 1, text: 'Hello!', sender: 'other' },
//         { id: 2, text: 'Hi, how are you?', sender: 'me' },
//     ])

//     if (!selectedUser) {
//         return (
//             <div className="flex-1 flex items-center justify-center text-gray-800">
//                 Select a conversation
//             </div>
//         )
//     }

//     const sendMessage = (text) => {
//         setMessages([...messages, { id: Date.now(), text, sender: 'me' }])
//     }

//     return (
//         <div className="flex-1 flex flex-col">
//             {/* Header */}
//             <div className="p-4 border-b bg-black font-semibold text-3xl">
//                 {selectedUser.name}
//             </div>

//             {/* Messages */}
//             <div className="flex-1 p-4 overflow-y-auto space-y-3">
//                 {messages.map((msg) => (
//                     <div
//                         key={msg.id}
//                         className={`max-w-xs p-2 rounded-lg text-2xl ${msg.sender === 'me'
//                                 ? 'ml-auto bg-blue-500 text-white'
//                                 : 'bg-black-200'
//                             }`}
//                     >
//                         {msg.text}
//                     </div>
//                 ))}
//             </div>

//             {/* Input */}
//             <MessageInput onSend={sendMessage} />
//         </div>
//     )
// }
