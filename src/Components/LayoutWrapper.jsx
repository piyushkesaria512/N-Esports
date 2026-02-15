'use client';

import Sidebar from './SidebarItem';

const LayoutWrapper = ({ children }) => {
    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">{children}</div>
        </div>
    );
};

export default LayoutWrapper;
