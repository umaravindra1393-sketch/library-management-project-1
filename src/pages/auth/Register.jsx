import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserCircle, Lock, Mail, Link as LinkIcon } from 'lucide-react';

export function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Full name is required';

        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // Mock registration routing based on role for demo
            if (formData.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        }
    };

    return (
        <div className="p-8">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold">Create Account</h2>
                <p className="text-muted-foreground mt-2">Join the Digital Library System</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1 pl-1">Full Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <UserCircle className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <input
                            type="text"
                            className={`w-full pl-10 pr-4 py-2 bg-background border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-input focus:ring-primary'} rounded-lg focus:outline-none focus:ring-2 transition-colors`}
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs mt-1 pl-1">{errors.name}</p>}
                </div>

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

                <div>
                    <label className="block text-sm font-medium mb-1 pl-1">Role</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LinkIcon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <select
                            className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors appearance-none"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="user">Student / User</option>
                            <option value="admin">Administrator</option>
                        </select>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-md shadow-primary/20 mt-6"
                >
                    Create Account
                </button>
            </form>

            <p className="text-center mt-6 text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-primary hover:text-primary/80">
                    Sign In
                </Link>
            </p>
        </div>
    );
}
