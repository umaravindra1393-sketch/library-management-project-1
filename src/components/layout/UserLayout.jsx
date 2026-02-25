import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, Search, LogOut, Library, UserCircle } from 'lucide-react';

export function UserLayout() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        // Implement actual logout logic here
        navigate('/login');
    };

    const navItems = [
        { path: '/dashboard', icon: Search, label: 'Discover' },
        // Add more user routes here as needed (e.g., My Library)
    ];

    return (
        <div className="min-h-screen bg-background flex h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-border bg-card flex flex-col hidden md:flex shrink-0">
                <div className="h-16 flex items-center px-6 border-b border-border">
                    <Link to="/dashboard" className="flex items-center gap-2 font-bold text-xl">
                        <BookOpen className="w-6 h-6 text-primary" />
                        <span>EduLibrary</span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive
                                        ? 'bg-primary/10 text-primary font-medium'
                                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.label}
                            </Link>
                        )
                    })}
                </div>

                <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                            <UserCircle className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium truncate">Student User</p>
                            <p className="text-xs text-muted-foreground truncate">student@university.edu</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors text-sm font-medium"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content Areas */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
                {/* Mobile Header */}
                <header className="md:hidden h-16 border-b border-border bg-card flex items-center justify-between px-4 shrink-0">
                    <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg">
                        <BookOpen className="w-5 h-5 text-primary" />
                        <span>EduLibrary</span>
                    </Link>
                    <button onClick={handleLogout} className="p-2 text-muted-foreground hover:text-red-500">
                        <LogOut className="w-5 h-5" />
                    </button>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto bg-background p-4 md:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
