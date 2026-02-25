import { useState } from 'react';
import { Upload, Plus, FileText, Image as ImageIcon, Film, Package, MoreVertical, Edit, Trash2 } from 'lucide-react';

const INITIAL_RESOURCES = [
    { id: 1, title: 'Introduction to React', type: 'PDF', status: 'Published', date: 'Oct 24, 2023', downloads: 1234 },
    { id: 2, title: 'Advanced Calculus', type: 'E-Book', status: 'Published', date: 'Nov 02, 2023', downloads: 856 },
    { id: 3, title: 'World History Audio', type: 'Audio', status: 'Draft', date: 'Jan 15, 2024', downloads: 0 },
];

export function AdminDashboard() {
    const [resources, setResources] = useState(INITIAL_RESOURCES);
    const [isUploading, setIsUploading] = useState(false);

    const getIconForType = (type) => {
        switch (type) {
            case 'PDF': return <FileText className="w-5 h-5 text-red-500" />;
            case 'Image': return <ImageIcon className="w-5 h-5 text-blue-500" />;
            case 'Audio': return <Film className="w-5 h-5 text-purple-500" />;
            default: return <Package className="w-5 h-5 text-gray-500" />;
        }
    };

    const getStatusBadge = (status) => {
        return status === 'Published'
            ? <span className="px-2.5 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-medium">Published</span>
            : <span className="px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full text-xs font-medium">Draft</span>;
    };

    const handleDelete = (id) => {
        setResources(resources.filter(r => r.id !== id));
    };

    return (
        <div className="space-y-8 pb-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10" />
                    <h3 className="text-primary-foreground/80 font-medium mb-1">Total Resources</h3>
                    <p className="text-4xl font-bold">1,248</p>
                    <div className="mt-4 text-sm font-medium bg-primary-foreground/20 inline-block px-3 py-1 rounded-full">
                        +12 this week
                    </div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                    <h3 className="text-muted-foreground font-medium mb-1">Active Users</h3>
                    <p className="text-4xl font-bold">8,492</p>
                    <div className="mt-4 text-sm font-medium text-green-500 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                        +5.2% from last month
                    </div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                    <h3 className="text-muted-foreground font-medium mb-1">Total Downloads</h3>
                    <p className="text-4xl font-bold">45.2K</p>
                    <div className="mt-4 text-sm font-medium text-green-500 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                        +12.1% from last month
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area: Resource Table */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold">Recent Resources</h2>
                        <button
                            onClick={() => setIsUploading(true)}
                            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors md:hidden"
                        >
                            <Plus className="w-4 h-4" />
                            Add New
                        </button>
                    </div>

                    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-muted/50 text-muted-foreground text-sm uppercase tracking-wider">
                                        <th className="px-6 py-4 font-medium">Resource Info</th>
                                        <th className="px-6 py-4 font-medium">Status</th>
                                        <th className="px-6 py-4 font-medium hidden sm:table-cell">Date</th>
                                        <th className="px-6 py-4 font-medium hidden md:table-cell">Downloads</th>
                                        <th className="px-6 py-4 font-medium text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {resources.map((resource) => (
                                        <tr key={resource.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                                                        {getIconForType(resource.type)}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-foreground">{resource.title}</p>
                                                        <p className="text-xs text-muted-foreground">{resource.type}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {getStatusBadge(resource.status)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground hidden sm:table-cell">
                                                {resource.date}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground hidden md:table-cell">
                                                {resource.downloads.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-primary/10">
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(resource.id)}
                                                        className="p-2 text-muted-foreground hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {resources.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                                                No resources found. Upload some to get started.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar Area: Upload Form */}
                <div className={`space-y-6 ${!isUploading ? 'hidden lg:block' : 'block'}`}>
                    <div className="bg-card border border-border rounded-xl shadow-sm p-6 sticky top-6">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Upload className="w-5 h-5 text-primary" />
                            Upload Resource
                        </h2>

                        <form className="space-y-4 text-sm" onSubmit={(e) => { e.preventDefault(); alert('Resource uploaded mock'); setIsUploading(false); }}>
                            <div>
                                <label className="block font-medium mb-1.5 text-foreground">Title</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="e.g. Molecular Biology basics"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block font-medium mb-1.5 text-foreground">Category</label>
                                <select className="w-full px-3 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                                    <option>Programming</option>
                                    <option>Mathematics</option>
                                    <option>Science</option>
                                    <option>History</option>
                                </select>
                            </div>

                            <div>
                                <label className="block font-medium mb-1.5 text-foreground">Resource File</label>
                                <div className="border-2 border-dashed border-input rounded-xl p-6 text-center hover:bg-secondary/50 transition-colors cursor-pointer group">
                                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground group-hover:text-primary transition-colors" />
                                    <p className="font-medium mb-1">Click to browse or drag & drop</p>
                                    <p className="text-xs text-muted-foreground">PDF, MP4, MP3 up to 50MB</p>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsUploading(false)}
                                    className="flex-1 lg:hidden py-2.5 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 shadow-md shadow-primary/20 transition-colors"
                                >
                                    Upload & Publish
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
