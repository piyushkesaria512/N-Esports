"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'Players', path: '/players' },
        { name: 'Highlights', path: '/highlights' },
        { name: 'Tournaments', path: '/tournaments' },
        { name: 'Community', path: '/community' },
        { name: 'Upload', path: '/upload' },
    ];

    return (
        <div className="h-screen bg-gray-900 text-white p-4 w-52 flex flex-col gap-4">
            <h1 className="text-2xl font-bold mb-6">NEPHY</h1>
            {navItems.map((item) => (
                <Link
                    key={item.name}
                    href={item.path}
                    className={`hover:text-cyan-400 transition-all ${pathname === item.path ? 'text-cyan-400 font-semibold' : ''
                        }`}
                >
                    {item.name}
                </Link>
            ))}
        </div>
    );
};

export default Sidebar;
