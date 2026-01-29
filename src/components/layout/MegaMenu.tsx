import { ChevronRight } from 'lucide-react';

interface MegaMenuProps {
    isOpen: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    type: 'Programs' | 'Knowledge Hub' | null;
}

export const MegaMenu = ({ isOpen, onMouseEnter, onMouseLeave, type }: MegaMenuProps) => {
    if (!isOpen || !type) return null;
    const isPrograms = type === 'Programs';

    return (
        <div
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="absolute top-full left-1/2 -translate-x-1/2 w-full max-w-7xl bg-white text-slate-900 shadow-[0_30px_60px_rgba(0,0,0,0.25)] rounded-b-xl overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200 z-50 border-x border-b border-slate-100"
        >
            <div className="grid grid-cols-12 min-h-[380px]">
                {/* Left Sidebar */}
                <div className="col-span-3 bg-white p-6 relative flex flex-col border-r border-slate-50">
                    <div className="w-full space-y-4">
                        {isPrograms ? (
                            <a href="#" className="block w-full py-3 bg-[#881337] text-white rounded-full text-[10px] font-bold uppercase tracking-widest text-center shadow-md hover:bg-[#70102d] transition-colors">
                                About Us
                            </a>
                        ) : (
                            <>
                                <a href="#" className="block w-full py-3 bg-[#881337] text-white rounded-full text-[10px] font-bold uppercase tracking-widest text-center shadow-md hover:bg-[#70102d] transition-colors">
                                    Knowledge Hub
                                </a>
                                <div className="px-4 space-y-4 pt-4">
                                    <a href="#" className="block text-[10px] font-bold text-shp-dark-blue uppercase tracking-widest hover:text-shp-blue transition-colors">
                                        Knowledge Pathways
                                    </a>
                                    <a href="#" className="block text-[10px] font-bold text-shp-dark-blue uppercase tracking-widest hover:text-shp-blue transition-colors">
                                        Curated Collection
                                    </a>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="mt-auto -ml-6 -mb-6 w-[130%] h-32 opacity-100 pointer-events-none">
                        <svg viewBox="0 0 300 150" className="w-full h-full" preserveAspectRatio="none">
                            <path d="M0,120 C60,150 120,80 200,120 C240,140 300,110 300,110" fill="none" stroke="#f97316" strokeWidth="3" />
                            <path d="M0,105 C50,135 110,65 190,105 C230,125 300,95 300,95" fill="none" stroke="#0ea5e9" strokeWidth="3" />
                            <path d="M0,90 C50,120 100,50 180,90 C220,110 300,80 300,80" fill="none" stroke="#1e3a8a" strokeWidth="3" />
                            <path d="M0,75 C40,105 90,40 170,75 C210,95 300,65 300,65" fill="none" stroke="#6366f1" strokeWidth="2" />
                            <path d="M0,135 C70,165 130,95 210,135 C250,155 300,125 300,125" fill="none" stroke="#06b6d4" strokeWidth="2" />
                        </svg>
                    </div>
                </div>

                {/* Right Content */}
                <div className="col-span-9 p-10 pt-12 pb-16 flex flex-col relative">
                    <div className="flex justify-between items-start mb-8">
                        <div className="max-w-xl">
                            <h3 className="text-2xl font-bold text-shp-dark-blue mb-3">
                                {isPrograms ? 'About Us' : 'Knowledge Hub'}
                            </h3>
                            <p className="text-base text-slate-700 leading-relaxed font-normal">
                                {isPrograms
                                    ? 'Groups dedicated to enhancing healthcare delivery through innovative research and community engagement.'
                                    : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna adipiscing elit.'
                                }
                            </p>
                        </div>
                        <button className="flex items-center gap-2.5 px-7 py-2.5 border border-slate-200 rounded-full text-sm font-bold text-shp-dark-blue hover:bg-slate-50 hover:border-slate-300 transition-all shrink-0 mt-2">
                            Discover <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="w-full h-[1px] bg-slate-100 mb-8"></div>
                    <div className="grid grid-cols-3 gap-y-6 gap-x-12 relative z-10">
                        {isPrograms ? (
                            <>
                                <div className="space-y-6">
                                    <a href="#" className="block text-sm font-bold text-slate-800 hover:text-shp-blue transition-colors">Our Plan</a>
                                    <a href="#" className="block text-sm font-bold text-slate-800 hover:text-shp-blue transition-colors">Our Team</a>
                                </div>
                                <div className="space-y-6">
                                    <a href="#" className="block text-sm font-bold text-slate-800 hover:text-shp-blue transition-colors">Our Partners</a>
                                    <a href="#" className="block text-sm font-bold text-slate-800 hover:text-shp-blue transition-colors">Governance</a>
                                </div>
                                <div className="space-y-6">
                                    <a href="#" className="block text-sm font-bold text-slate-800 hover:text-shp-blue transition-colors">Our Impact</a>
                                </div>
                            </>
                        ) : (
                            <div className="grid grid-cols-3 gap-y-8 gap-x-12">
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
