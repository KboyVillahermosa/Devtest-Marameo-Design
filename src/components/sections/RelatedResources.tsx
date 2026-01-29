import { ChevronRight } from 'lucide-react';


// Reusable Resource Card Component
interface ResourceCardProps {
    title: string;
    description: string;
    type: string;
    duration: string;
    moduleCount: number;
    isMain?: boolean;
}

const ResourceCard = ({ title, description, type, duration, moduleCount, isMain = false }: ResourceCardProps) => {
    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col h-full border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-xs font-medium text-slate-500">
                <div className="w-8 h-8 rounded-lg bg-shp-dark-blue flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-white">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </div>
                <span>{type}</span>
                <span>•</span>
                <span>{moduleCount} modules</span>
                <span>•</span>
                <span>{duration}</span>
            </div>

            <h3 className="text-xl font-bold text-shp-dark-blue mb-3 group-hover:text-shp-blue transition-colors line-clamp-2">
                {title}
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                {description}
            </p>

            <div className="mt-auto flex items-center justify-between">
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-sm font-bold hover:border-shp-blue hover:text-shp-blue hover:bg-blue-50 transition-all">
                    {isMain ? 'View Knowledge Pathway' : 'View Resource'}
                    <ChevronRight className="w-4 h-4" />
                </button>

                {!isMain && (
                    <button className="p-2 text-slate-400 hover:text-shp-blue transition-colors">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
};

export const RelatedResources = () => {
    const resources = [
        {
            title: "Research Methods Cheat Sheet",
            description: "A quick reference guide to common research methodologies used in health and clinical research.",
            type: "Knowledge Pathway",
            duration: "45 minutes",
            moduleCount: 4
        },
        {
            title: "Data Management and Privacy in Health Research",
            description: "Guide to managing participant data securely and in compliance with privacy regulations.",
            type: "Knowledge Pathway",
            duration: "45 minutes",
            moduleCount: 4
        },
        {
            title: "Designing your study",
            description: "Move from curiosity to clarity—this pathway helps you define a research question, choose the right methods, and plan your study effectively.",
            type: "Knowledge Pathway",
            duration: "45 minutes",
            moduleCount: 4,
            isMain: true
        }
    ];

    return (
        <section className="bg-slate-50 py-16 border-t border-slate-200">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Related Resources</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resources.map((resource, index) => (
                        <ResourceCard key={index} {...resource} />
                    ))}
                </div>
            </div>
        </section>
    );
};
