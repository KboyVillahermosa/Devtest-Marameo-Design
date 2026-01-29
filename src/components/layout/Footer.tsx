import { Linkedin, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

export const Footer = () => {
    return (
        <footer className="relative bg-shp-dark-blue text-white mt-12 pt-20 pb-10">
            <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none transform -translate-y-[99%] z-0">
                <svg className="relative block w-full h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    {/* Deep Navy Base - Deep smooth curve */}
                    <path d="M0,120 L1200,120 L1200,30 C850,115 350,115 0,60 L0,120 Z" fill="#172554"></path>

                    {/* White Wave (Separator) */}
                    <path d="M400,100 C750,110 1050,60 1200,10 L1200,30 C1050,80 750,125 400,100 Z" fill="#ffffff" opacity="0.9"></path>

                    {/* Main Orange Wave - Swooping Up Right */}
                    <path d="M420,100 C750,110 1050,55 1200,0 L1200,25 C1050,75 750,115 420,100 Z" fill="#f97316"></path>

                    {/* Light Orange Highlight */}
                    <path d="M420,100 C750,110 1050,55 1200,0 L1200,10 C1050,65 750,110 420,100 Z" fill="#fb923c" opacity="0.6"></path>
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4 space-y-8">
                        <div>
                            <div className="flex items-center mb-6">
                                <img
                                    src="/images/footer-logo.png"
                                    alt="Sydney Health Partners"
                                    className="h-20 w-auto object-contain"
                                />
                            </div>

                            <address className="not-italic text-sm text-slate-300 space-y-1 mb-6">
                                <p>Level 2 The Hub</p>
                                <p>Charles Perkins Centre (D17)</p>
                                <p>The University of Sydney NSW 2006</p>
                            </address>

                            <div className="flex items-center gap-4">
                                <a href="#" className="inline-flex items-center justify-center px-6 py-2.5 border border-slate-500 rounded-full text-sm font-medium hover:bg-white hover:text-shp-dark-blue transition-colors">
                                    Contact Us <ChevronRight className="w-4 h-4 ml-1" />
                                </a>
                                <a href="#" className="p-2 text-slate-300 hover:text-white transition-colors">
                                    <Linkedin className="w-6 h-6" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="pt-8">
                            <h4 className="text-[#f97316] font-bold text-xs uppercase tracking-widest mb-6">Quick Links</h4>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300">
                                <a href="#" className="hover:text-white transition-colors">About Us</a>
                                <a href="#" className="hover:text-white transition-colors">Knowledge Hub</a>
                                <a href="#" className="hover:text-white transition-colors">Our Impact</a>
                                <a href="#" className="hover:text-white transition-colors">News</a>
                                <a href="#" className="hover:text-white transition-colors">Programs</a>
                                <a href="#" className="hover:text-white transition-colors">Training and Events</a>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-8 space-y-10">

                        <div className="bg-white rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                            <div className="relative z-10 max-w-md">
                                <h3 className="text-2xl font-bold text-shp-dark-blue mb-2">Join Our Mailing List</h3>
                                <p className="text-slate-600 mb-0">To receive the latest news, events, training and opportunities from Sydney Health Partners</p>
                            </div>
                            <Button variant="primary" className="shrink-0 bg-[#be123c] hover:bg-[#9f1239] text-white px-8 py-3 h-auto shadow-none relative z-10">
                                Become a site member to join
                            </Button>

                            <div className="absolute right-0top-0 h-full w-1/3 opacity-10 pointer-events-none">
                                <svg viewBox="0 0 200 200" className="h-full w-full" preserveAspectRatio="none">
                                    <path d="M0,0 C50,100 150,50 200,200 L200,0 Z" fill="#0ea5e9" />
                                </svg>
                            </div>
                        </div>

                        {/* Accreditation */}
                        <div className="space-y-4">
                            <h4 className="text-[#f97316] font-bold text-xs uppercase tracking-widest">Accreditation</h4>
                            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                                We are accredited by the National Health and Medical Research Council as a Research Translation Centre – recognition of our leadership in research and the translation of evidence into excellent patient care.
                            </p>

                            {/* Logos Placeholder */}
                            <div className="flex flex-wrap items-center gap-8 pt-4 opacity-80">
                                {/* Simulated White Logos */}
                                <div className="flex items-center gap-2">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Coat_of_arms_of_Australia_white.svg/1200px-Coat_of_arms_of_Australia_white.svg.png" className="h-12 w-auto opacity-90 brightness-0 invert" alt="Australian Government" />
                                </div>
                                <div className="h-10 w-px bg-slate-600"></div>
                                <div className="text-xs font-bold tracking-wide border border-white/30 p-2 rounded">
                                    NHMRC ACCREDITED<br />RESEARCH TRANSLATION<br />CENTRE
                                </div>
                                <div className="h-10 w-px bg-slate-600"></div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold tracking-widest uppercase">A member of</span>
                                    <span className="text-xl font-bold tracking-tighter">AHRA</span>
                                </div>
                            </div>
                        </div>

                        {/* Acknowledgement */}
                        <div className="space-y-4 pt-4 border-t border-white/10">
                            <h4 className="text-[#f97316] font-bold text-xs uppercase tracking-widest">Acknowledgement of Country</h4>
                            <p className="text-xs text-slate-400 leading-relaxed max-w-4xl">
                                We recognise and pay respect to the Elders and communities – past, present, and emerging – of the lands on which we work and live. For thousands of years, they have shared and exchanged knowledges across innumerable generations for the benefit of all.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
                    <div className="flex flex-wrap items-center gap-4 md:gap-8">
                        <span>Copyright © Sydney Health Partners.</span>
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Disclaimer</a>
                        <a href="#" className="hover:text-white">Sitemap</a>
                    </div>
                    <div>
                        Website by <span className="font-bold text-slate-300">Marameo Design</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
