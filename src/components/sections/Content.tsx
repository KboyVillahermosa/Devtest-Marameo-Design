import { useState } from 'react';
import { Check, Plus, Minus, Linkedin, Facebook, Printer, Bookmark, Smile, Meh, Frown, ChevronRight, Play } from 'lucide-react';


export const Content = () => {
    const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);
    return (
        <section className="bg-white py-16">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12">

                    {/* Main Content Column */}
                    <div className="lg:col-span-8 space-y-12">

                        {/* Info Box */}
                        <div className="bg-sky-50 rounded-2xl p-8 border border-sky-100">
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Who Is This For</h3>
                                <p className="text-slate-700 leading-relaxed">
                                    Health researchers, clinical trial coordinators, data managers, and students working with sensitive health data who need to understand best practices in data security and privacy.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Key Takeaways</h3>
                                <ul className="space-y-3">
                                    {[
                                        "Understand legal and ethical obligations for handling health data",
                                        "Learn how to securely store and manage participant data",
                                        "Explore de-identification strategies and data sharing considerations",
                                        "Recognise the role of data governance in research integrity"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-700">
                                            <Check className="w-5 h-5 text-shp-blue mt-0.5 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Description Text */}
                        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                            <p>
                                Protecting personal health information is not only a legal requirement but also a cornerstone of ethical research. Data Management and Privacy in Health Research offers clear, practical guidance on how to handle sensitive data throughout the research lifecycle. This resource explores key topics including data collection protocols, storage and access control, de-identification techniques, and compliance with privacy legislation such as the Privacy Act and relevant state or institutional frameworks. Designed with researchers in mind, this resource equips you with the confidence to manage data securely and ethically, ensuring research integrity and participant trust.
                            </p>
                        </div>

                        {/* Video Thumbnail */}
                        <div className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer aspect-video bg-slate-100">
                            {/* Placeholder for the user's uploaded image if they had one, using a generic lab placeholder for now */}
                            <img
                                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2070&auto=format&fit=crop"
                                alt="Lab research"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/30 transition-colors flex items-center justify-center">
                                <div className="w-20 h-20 bg-shp-red rounded-full flex items-center justify-center shadow-2xl scale-100 group-hover:scale-110 transition-transform">
                                    <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                                </div>
                            </div>
                        </div>

                        {/* Transcript Accordion */}
                        <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                            <button
                                onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
                                className="w-full p-4 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors text-left"
                            >
                                <span className="font-bold text-slate-800">Transcript</span>
                                {isTranscriptOpen ? (
                                    <Minus className="w-5 h-5 text-slate-500" />
                                ) : (
                                    <Plus className="w-5 h-5 text-slate-500" />
                                )}
                            </button>

                            {isTranscriptOpen && (
                                <div className="p-6 bg-white border-t border-slate-200 animate-in slide-in-from-top-2 duration-200">
                                    <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
                                        <p><span className="font-bold text-slate-900">Dr. Melissa Nguyen:</span> Welcome to this module on Data Management and Privacy in Health Research. Today, we'll be discussing the critical importance of protecting participant data.</p>
                                        <p><span className="font-bold text-slate-900">A/Prof. David Chen:</span> That's right, Melissa. As researchers, we have both a legal and an ethical obligation to ensure that the information entrusted to us is handled with the utmost care.</p>
                                        <p><span className="font-bold text-slate-900">Dr. Melissa Nguyen:</span> We'll start by looking at the lifecycle of data – from collection and storage to sharing and eventual disposal. At every stage, there are specific risks we need to manage.</p>
                                        <p><i>(Video continues to explore detailed case studies and best practice protocols...)</i></p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Presenters */}
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">About The Presenters</h2>
                            <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
                                <p>
                                    <strong className="text-slate-900">Dr. Melissa Nguyen</strong> – Data Governance Lead, Sydney Local Health District; specialises in privacy frameworks and secure data infrastructure.
                                </p>
                                <p>
                                    <strong className="text-slate-900">A/Prof. David Chen</strong> – Implementation Scientist and Clinical Trialist; experienced in designing ethical research protocols and data sharing models in multisite studies.
                                </p>
                            </div>
                        </div>

                        {/* Feedback */}
                        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8">
                            <h4 className="font-bold text-slate-900 mb-6 text-lg">Was this resource helpful to you?</h4>
                            <div className="flex flex-wrap gap-4">
                                <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 text-slate-600 hover:border-shp-blue hover:text-shp-blue hover:bg-blue-50 transition-all font-medium">
                                    <Frown className="w-5 h-5" />
                                    Not helpful
                                </button>
                                <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 text-slate-600 hover:border-shp-blue hover:text-shp-blue hover:bg-blue-50 transition-all font-medium">
                                    <Meh className="w-5 h-5" />
                                    Somewhat helpful
                                </button>
                                <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 text-slate-600 hover:border-shp-blue hover:text-shp-blue hover:bg-blue-50 transition-all font-medium">
                                    <Smile className="w-5 h-5" />
                                    Very helpful
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4 space-y-8">

                        {/* Usage Context Card */}
                        <div className="bg-slate-50 p-8 rounded-2xl">
                            <h3 className="font-bold text-slate-900 text-lg mb-6">Usage Context</h3>

                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Included in Knowledge Pathways</h4>
                                    <div className="space-y-3">
                                        <a href="#" className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between hover:border-shp-blue hover:shadow-md transition-all group">
                                            <span className="font-bold text-shp-dark-blue text-sm">Introduction to Health Research</span>
                                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-shp-blue" />
                                        </a>
                                        <a href="#" className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between hover:border-shp-blue hover:shadow-md transition-all group">
                                            <span className="font-bold text-shp-dark-blue text-sm">Clinical Research Methods</span>
                                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-shp-blue" />
                                        </a>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Included in Curated Collections</h4>
                                    <div className="space-y-3">
                                        <a href="#" className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between hover:border-shp-blue hover:shadow-md transition-all group">
                                            <span className="font-bold text-shp-dark-blue text-sm">Research Ethics and Governance</span>
                                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-shp-blue" />
                                        </a>
                                        <a href="#" className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between hover:border-shp-blue hover:shadow-md transition-all group">
                                            <span className="font-bold text-shp-dark-blue text-sm">Consumer engagement in action</span>
                                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-shp-blue" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Share Tools */}
                        <div className="bg-slate-50 p-8 rounded-2xl">
                            <h3 className="font-bold text-slate-900 text-lg mb-6">Share, print, and save</h3>
                            <div className="flex items-center gap-6">
                                <a href="#" className="text-shp-dark-blue hover:text-shp-blue transition-colors"><Linkedin className="w-5 h-5" /></a>
                                <a href="#" className="text-shp-dark-blue hover:text-shp-blue transition-colors"><Facebook className="w-5 h-5" /></a>
                                <a href="#" className="text-shp-dark-blue hover:text-shp-blue transition-colors">
                                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                                    </svg>
                                </a>
                                <div className="w-px h-5 bg-slate-300"></div>
                                <button className="text-shp-dark-blue hover:text-shp-blue transition-colors"><Printer className="w-5 h-5" /></button>
                                <button className="text-shp-dark-blue hover:text-shp-blue transition-colors"><Bookmark className="w-5 h-5" /></button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};
