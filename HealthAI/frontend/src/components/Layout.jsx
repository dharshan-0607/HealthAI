import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import AIChatBot from './AIChatBot';

function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
            <AIChatBot />
        </div>
    );
}

export default Layout;
