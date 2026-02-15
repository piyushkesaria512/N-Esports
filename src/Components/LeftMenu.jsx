'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import SidebarItem from './SidebarItem'
import Link from 'next/link'

const LeftMenu = ({ type }) => {
    const [collapsed, setCollapsed] = useState(false)
    return (
        <aside
            className={`h-50 min-vh-100 rounded-2xl bg-gradient-to-b from-[#111] to-[#0a0a0a] transition-all  duration-300 flex flex-col ${collapsed ? 'w-16' : 'w-64'}`}
        >
            {/* Header / Toggle */}
            <div className="h-14 flex items-center justify-between px-4">
                {!collapsed && (
                    // <span className="text-white font-semibold">NEPHY</span>
                    <Link className='font-bold text-xl text-blue-600 text-decoration-none' href="/">NEPHY</Link>
                )}

                <button onClick={() => setCollapsed(!collapsed)}>
                    <Image
                        src="/images/sidebar-open.png"
                        alt="toggle"
                        width={32}
                        height={32}
                        className={`transition-transform ${collapsed ? 'rotate-180' : ''
                            }`}
                    />
                </button>
            </div>

            {/* Menu */}
            <nav className="mt-2 flex flex-col gap-1">
                <SidebarItem icon="/images/posts.png" label="Upload" href="/upload" collapsed={collapsed} />
                <SidebarItem icon="/images/activity.png" label="Activity" collapsed={collapsed} />
                <SidebarItem icon="/images/events.png" label="Events" collapsed={collapsed} />
                <SidebarItem icon="/images/videos.png" label="Live" collapsed={collapsed} />
                <SidebarItem icon="/images/profile.png" label="Profile"  href='/profile/123' collapsed={collapsed} />
                <SidebarItem icon="/images/messages.png" label="Messages" href="/chatbox" collapsed={collapsed} />
                <SidebarItem icon="/images/org.png" label="Organisation" collapsed={collapsed} />
                <SidebarItem icon="/images/news.png" label="News" href="/news" collapsed={collapsed} />
                <SidebarItem icon="/images/settings.png" label="Settings" href="/settings" collapsed={collapsed} />
            </nav>
        </aside>
    )
}

export default LeftMenu
