'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

export default function SidebarItem({
    icon,
    label,
    href = '/',
    collapsed,
    active = false,
}) {
    const pathname = usePathname()
    const isActive = pathname === href || pathname.startsWith(`${href}/`)

    return (
        <Link
            href={href}
            className={`group relative flex items-center h-11 rounded-md
                        transition-all text-decoration-none
                        ${collapsed ? 'justify-center' : 'px-4 gap-3'}
                        ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}`}
        >
            {icon && (
                <Image
                    src={icon}
                    alt={label}
                    width={collapsed ? 26 : 18}
                    height={collapsed ? 26 : 18}
                    className="transition-all duration-200 group-hover:scale-110"
                />
            )}

            {!collapsed && (
                <span className="text-sm text-gray-200">{label}</span>
            )}

            {/* Tooltip (Collapsed only) */}
            {collapsed && (
                <span
                    className="absolute left-14 scale-0 rounded bg-black px-2 py-1 text-xs text-white group-hover:scale-100 transition-transform"
                >
                    {label}
                </span>
            )}
        </Link>
    )
}


