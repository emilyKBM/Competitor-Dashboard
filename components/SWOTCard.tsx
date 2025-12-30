
import React from 'react';
import { ShieldCheck, ShieldAlert, Zap, AlertTriangle } from 'lucide-react';

interface SWOTCardProps {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

const SWOTCard: React.FC<SWOTCardProps> = ({ strengths, weaknesses, opportunities, threats }) => {
  const sections = [
    { title: 'Strengths', items: strengths, icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Weaknesses', items: weaknesses, icon: ShieldAlert, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Opportunities', items: opportunities, icon: Zap, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Threats', items: threats, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {sections.map((section) => (
        <div key={section.title} className={`${section.bg} rounded-2xl p-6 border border-white/50 shadow-sm transition-all hover:shadow-md`}>
          <div className="flex items-center gap-2 mb-4">
            <div className={`p-2 rounded-lg bg-white ${section.color}`}>
              <section.icon size={20} />
            </div>
            <h4 className={`font-bold text-sm uppercase tracking-wider ${section.color}`}>{section.title}</h4>
          </div>
          <ul className="space-y-2">
            {section.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${section.color.replace('text', 'bg')}`}></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default SWOTCard;
