import { Play, Clock, Calendar, User, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero = () => {
    return (
        <section className="relative bg-shp-dark-blue text-white pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden flex items-start">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-full md:w-[60%] h-full pointer-events-none overflow-hidden z-0">
                <svg viewBox="0 0 1000 400" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{ stopColor: '#0ea5e9', stopOpacity: 1 }} /> {/* Sky Blue */}
                            <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 1 }} />
                        </linearGradient>
                    </defs>
                    <g fill="none" strokeLinecap="round" className="opacity-90">
                        <path d="M550,0 C650,200 800,280 1000,250" stroke="#172554" strokeWidth="60" className="opacity-50" />
                        <path d="M580,0 C680,180 820,250 1000,220" stroke="#06b6d4" strokeWidth="20" />
                        <path d="M595,0 C695,175 835,245 1000,215" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
                        <path d="M610,0 C710,160 850,230 1000,200" stroke="#0284c7" strokeWidth="18" />
                        <path d="M635,0 C735,140 865,210 1000,180" stroke="#f97316" strokeWidth="12" />
                        <path d="M660,0 C760,120 880,190 1000,160" stroke="#1d4ed8" strokeWidth="16" />
                        <path d="M690,0 C790,100 895,170 1000,140" stroke="#22d3ee" strokeWidth="10" />
                    </g>
                </svg>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-shp-dark-blue via-shp-dark-blue/95 to-transparent z-0"></div>

            <div className="container mx-auto px-4 relative z-10 w-full">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                    <span className="hover:text-white cursor-pointer transition-colors">Home</span>
                    <ChevronRight className="w-3 h-3" />
                    <span className="hover:text-white cursor-pointer transition-colors">Knowledge Hub</span>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-white font-medium">Research Method Cheat Sheet</span>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-8">
                        {/* Video Icon/Badge */}
                        <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl mb-8">
                            <div className="bg-white text-shp-dark-blue p-1.5 rounded-lg shadow-lg">
                                <Play className="w-3.5 h-3.5 fill-current" />
                            </div>
                            <span className="text-sm font-semibold tracking-wide">Video Resource</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] mb-6 tracking-tight">
                            Data Management and <br className="hidden md:block" />
                            Privacy in Health Research
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
                            An essential guide to responsible data handling in health research, covering storage, privacy, de-identification, and legal compliance.
                        </p>

                        {/* Metadata */}
                        <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-sm text-slate-300 font-medium">
                            <div className="flex items-center gap-2.5">
                                <div className="p-1 bg-slate-700/50 rounded-full">
                                    <User className="w-3.5 h-3.5" />
                                </div>
                                <span>SHP Research Methods Team</span>
                            </div>
                            <div className="w-1 h-1 rounded-full bg-slate-600 hidden md:block"></div>
                            <div className="flex items-center gap-2.5">
                                <Clock className="w-4 h-4 text-cyan-400" />
                                <span>15 minute</span>
                            </div>
                            <div className="w-1 h-1 rounded-full bg-slate-600 hidden md:block"></div>
                            <div className="flex items-center gap-2.5">
                                <Calendar className="w-4 h-4 text-cyan-400" />
                                <span>Updated March 12, 2026</span>
                            </div>
                        </div>
                    </div>

                    {/* Actions Column */}
                    <div className="lg:col-span-4 flex flex-col gap-5 lg:items-end lg:pt-20">
                        <Button variant="primary" size="lg" className="w-full sm:w-auto min-w-[220px] shadow-xl shadow-rose-900/20 text-lg h-14 bg-[#9f1239] hover:bg-[#881337] border-0 ring-0">
                            Watch Resource
                        </Button>
                        <Button variant="secondary" size="lg" className="w-full sm:w-auto min-w-[220px]">
                            Add to my collection
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};
