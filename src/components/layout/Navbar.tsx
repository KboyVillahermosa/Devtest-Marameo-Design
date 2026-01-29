import { useState } from 'react';
import { Search, Menu, X, ChevronDown } from 'lucide-react';
import { MegaMenu } from './MegaMenu';

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    const navLinks = [
        { name: 'Knowledge Hub', href: '#' },
        { name: 'Programs', href: '#' },
        { name: 'Training and Events', href: '#' },
        { name: 'News', href: '#' },
        { name: 'About us', href: '#' },
    ];

    const handleMouseEnter = (name: string) => {
        setHoveredItem(name);
    };

    const handleMouseLeave = () => {
        setHoveredItem(null);
    };

    return (
        <header className="w-full bg-white z-50 sticky top-0 border-b border-slate-100" onMouseLeave={handleMouseLeave}>
            {/* Top Row: Logo & Actions */}
            <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center">
                    <img
                        src="/images/logo.png"
                        alt="Sydney Health Partners"
                        className="h-10 md:h-14 w-auto object-contain"
                    />
                </a>

                {/* Desktop Actions */}
                <div className="hidden lg:flex items-center gap-6">
                    <a href="#" className="text-slate-700 font-bold hover:text-shp-blue transition-colors text-sm">Log in</a>
                    <button className="text-slate-500 hover:text-shp-blue transition-colors p-2 rounded-full hover:bg-slate-50">
                        <Search className="w-5 h-5" />
                    </button>
                    <button className="bg-[#991b3b] hover:bg-[#831833] text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm">
                        Contact Us
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex lg:hidden items-center gap-4">
                    <button className="text-slate-500 p-2">
                        <Search className="w-6 h-6" />
                    </button>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-shp-dark-blue p-2"
                    >
                        {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                    </button>
                </div>
            </div>

            {/* Bottom Row: Desktop Navigation */}
            <div className="hidden lg:block bg-shp-dark-blue text-white shadow-md relative">
                <div className="container mx-auto px-4">
                    <nav className="flex items-center h-12">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                onMouseEnter={() => handleMouseEnter(link.name)}
                                className="h-full"
                            >
                                <a
                                    href={link.href}
                                    className={`flex items-center h-full px-6 text-sm font-bold transition-all ${(hoveredItem === link.name)
                                            ? 'bg-blue-900/40 text-white'
                                            : 'hover:bg-white/5 text-slate-200 hover:text-white'
                                        }`}
                                >
                                    {(hoveredItem === link.name) && (
                                        <span className="mr-2.5 w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                                    )}
                                    {link.name}
                                </a>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Mega Menu Component */}
                <MegaMenu
                    isOpen={hoveredItem === 'Programs' || hoveredItem === 'Knowledge Hub'}
                    type={hoveredItem as 'Programs' | 'Knowledge Hub' | null}
                    onMouseEnter={() => handleMouseEnter(hoveredItem || '')}
                    onMouseLeave={handleMouseLeave}
                />
            </div>

            {/* Mobile Navigation Drawer */}
            <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl transition-all duration-300 ease-in-out origin-top ${isMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'
                }`}>
                <div className="max-h-[80vh] overflow-y-auto py-4">
                    <nav className="flex flex-col">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`px-6 py-4 flex items-center justify-between text-base font-bold ${hoveredItem === link.name ? 'text-shp-blue bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
                                    }`}
                            >
                                <span className="flex items-center">
                                    {hoveredItem === link.name && <span className="mr-3 w-2 h-2 rounded-full bg-shp-blue"></span>}
                                    {link.name}
                                </span>
                                <ChevronDown className="w-4 h-4 text-slate-400 -rotate-90" />
                            </a>
                        ))}
                    </nav>
                    <div className="px-6 pt-6 pb-2 space-y-3">
                        <button className="w-full bg-[#991b3b] text-white py-3 rounded-xl font-bold">
                            Contact Us
                        </button>
                        <button className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-bold">
                            Log in
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
