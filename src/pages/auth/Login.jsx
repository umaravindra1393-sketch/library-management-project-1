import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserCircle, Lock, Mail } from 'lucide-react';

export function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const validate = () => {
        const newErrors = {};
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

        if (!formData.password) newErrors.password = 'Password is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // Mock login routing based on email for demo
            if (formData.email.includes('admin')) {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        }
    };

    return (
        <div className="p-8">
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <UserCircle className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Welcome Back</h2>
                <p className="text-muted-foreground mt-2">Sign in to access your library</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1 pl-1">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <input
                            type="email"
                            className={`w-full pl-10 pr-4 py-2 bg-background border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-input focus:ring-primary'} rounded-lg focus:outline-none focus:ring-2 transition-colors`}
                            placeholder="you@university.edu"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs mt-1 pl-1">{errors.email}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1 pl-1">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <input
                            type="password"
                            className={`w-full pl-10 pr-4 py-2 bg-background border ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-input focus:ring-primary'} rounded-lg focus:outline-none focus:ring-2 transition-colors`}
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1 pl-1">{errors.password}</p>}
                </div>

                <div className="flex items-center justify-between text-sm mt-4 mb-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-input text-primary focus:ring-primary" />
                        <span className="text-muted-foreground">Remember me</span>
                    </label>
                    <a href="#" className="font-medium text-primary hover:text-primary/80">Forgot password?</a>
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-md shadow-primary/20"
                >
                    Sign In
                </button>
            </form>

            <p className="text-center mt-6 text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link to="/register" className="font-medium text-primary hover:text-primary/80">
                    Create one
                </Link>
            </p>
        </div>
    );
}
