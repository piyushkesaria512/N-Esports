'use client'

import { useState } from 'react'

export default function MessageInput({ onSend }) {
    const [text, setText] = useState('')

    const handleSend = () => {
        if (!text.trim()) return
        onSend(text)
        setText('')
    }

    return (
        <div className="p-4 border-t  flex gap-2">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 border rounded-lg px-3 py-2 focus:outline-none"
            />
            <button
                onClick={handleSend}
                className="bg-cyan-300 text-white px-4 rounded-lg"
            >
                Send
            </button>
        </div>
        
    )
}
