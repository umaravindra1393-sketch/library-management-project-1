import { Outlet } from 'react-router-dom';

export function AuthLayout() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
            <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl overflow-hidden z-10 relative">
                <Outlet />
            </div>
        </div>
    );
}
