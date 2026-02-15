'use client'

export default function ChatList({ users = [], onSelectUser }) {
    return (
        <div className="w-1/5 bg-black border-r">
            <h2 className="p-4 font-semibold text-2xl border-b text-cyan-800">
                Discussions
            </h2>

            {users.map(user => (
                <div
                    key={user.id}
                    onClick={() => onSelectUser(user)}
                    className="p-2 cursor-pointer hover:bg-gray-900 rounded-lg"
                >
                    <p className="font-medium text-white text-xl">
                        {user.name}
                    </p>

                    <p className="text-cyan-500 text-sm ml-3">
                        {user.lastMessage}
                    </p>
                </div>
            ))}
        </div>
    )
}
