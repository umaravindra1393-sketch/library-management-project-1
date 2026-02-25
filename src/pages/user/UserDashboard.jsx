import { useState } from 'react';
import { Search, Download, Filter, BookOpen, Clock, Star } from 'lucide-react';

const MOCK_RESOURCES = [
    { id: 1, title: 'Introduction to React', category: 'Programming', author: 'Sarah Drasner', type: 'PDF', size: '2.4 MB', rating: 4.8 },
    { id: 2, title: 'Advanced Calculus', category: 'Mathematics', author: 'James Stewart', type: 'E-Book', size: '15.1 MB', rating: 4.5 },
    { id: 3, title: 'World History: Modern Era', category: 'History', author: 'Elisabeth Gaynor', type: 'Audio', size: '45.0 MB', rating: 4.2 },
    { id: 4, title: 'Data Structures in C++', category: 'Computer Science', author: 'Mark Allen', type: 'PDF', size: '5.2 MB', rating: 4.9 },
    { id: 5, title: 'Principles of Physics', category: 'Physics', author: 'Resnick Halliday', type: 'PDF', size: '12.8 MB', rating: 4.7 },
    { id: 6, title: 'Organic Chemistry', category: 'Chemistry', author: 'Paula Yurkanis', type: 'E-Book', size: '18.4 MB', rating: 4.6 },
];

export function UserDashboard() {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Programming', 'Mathematics', 'Computer Science', 'Physics', 'History'];

    const filteredResources = MOCK_RESOURCES.filter(resource => {
        const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resource.author.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || resource.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-8 pb-8">
            {/* Header section with search */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-card p-6 rounded-2xl border border-border shadow-sm">
                <div className="flex-1 max-w-2xl">
                    <h1 className="text-3xl font-bold mb-2">Discover Resources</h1>
                    <p className="text-muted-foreground mb-6">Find the academic materials you need to succeed.</p>

                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by title, author, or keyword..."
                            className="w-full pl-12 pr-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="md:w-64">
                    <div className="flex items-center gap-2 mb-2 text-sm font-medium text-foreground pl-1">
                        <Filter className="w-4 h-4 text-primary" />
                        <h2>Filter by Category</h2>
                    </div>
                    <select
                        className="w-full p-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                        value={activeCategory}
                        onChange={(e) => setActiveCategory(e.target.value)}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Categories Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${activeCategory === cat
                                ? 'bg-primary text-primary-foreground shadow-md'
                                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-transparent'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Resource Grid */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        {activeCategory === 'All' ? 'All Resources' : `${activeCategory} Resources`}
                    </h2>
                    <span className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                        {filteredResources.length} results
                    </span>
                </div>

                {filteredResources.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredResources.map((resource) => (
                            <div key={resource.id} className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-all group hover:border-primary/30 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-semibold px-2.5 py-1 bg-primary/10 text-primary rounded-md">
                                        {resource.category}
                                    </span>
                                    <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
                                        <Star className="w-4 h-4 fill-current" />
                                        {resource.rating}
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors line-clamp-2">
                                    {resource.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mb-4">by {resource.author}</p>

                                <div className="mt-auto">
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4 border-t border-border pt-4">
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            {resource.type}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Database className="w-3.5 h-3.5" />
                                            {resource.size}
                                        </div>
                                    </div>

                                    <button className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-primary hover:text-primary-foreground text-secondary-foreground py-2 rounded-lg font-medium transition-colors">
                                        <Download className="w-4 h-4" />
                                        Download
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-card/50 rounded-2xl border border-dashed border-border">
                        <BookOpen className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                        <h3 className="text-xl font-semibold mb-2">No resources found</h3>
                        <p className="text-muted-foreground">Try adjusting your search or filters to find what you're looking for.</p>
                        <button
                            onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
                            className="mt-6 text-primary hover:underline font-medium"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

// Inline Mock Database icon as it wasn't imported in this file
function Database(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5V19A9 3 0 0 0 21 19V5" />
            <path d="M3 12A9 3 0 0 0 21 12" />
        </svg>
    )
}
