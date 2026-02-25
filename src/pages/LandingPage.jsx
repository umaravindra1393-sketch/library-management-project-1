import { Link } from 'react-router-dom';
import { BookOpen, UserCircle, ShieldCheck } from 'lucide-react';

export function LandingPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="z-10 text-center max-w-3xl px-6">
                <div className="mb-8 flex justify-center pb-4">
                    <div className="bg-primary/10 p-4 rounded-2xl">
                        <BookOpen className="w-16 h-16 text-primary" />
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent pb-2">
                    Digital Library System
                </h1>

                <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                    A centralized hub for educational content. Access learning resources, improve knowledge sharing, and boost your academic productivity.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to="/login"
                        className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
                    >
                        <UserCircle className="w-5 h-5" />
                        Login to Access
                    </Link>
                    <Link
                        to="/register"
                        className="flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-semibold text-lg hover:bg-secondary/80 transition-all hover:scale-105"
                    >
                        Create Account
                    </Link>
                </div>

                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-t border-border pt-12">
                    <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
                        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-primary" />
                            Quick Search
                        </h3>
                        <p className="text-muted-foreground">Find materials instantly with our advanced search and filtering system.</p>
                    </div>
                    <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
                        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-primary" />
                            Role-Based Access
                        </h3>
                        <p className="text-muted-foreground">Tailored experiences and secure access for both students and administrators.</p>
                    </div>
                    <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
                        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            High Productivity
                        </h3>
                        <p className="text-muted-foreground">Streamline your academic journey with organized and accessible content.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
