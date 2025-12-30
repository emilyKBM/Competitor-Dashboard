
import React from 'react';
import { Check, Minus, X } from 'lucide-react';
import { Competitor, FeatureDefinition } from '../types';

interface ComparisonMatrixProps {
  competitors: Competitor[];
  features: FeatureDefinition[];
}

const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({ competitors, features }) => {
  const categories = Array.from(new Set(features.map(f => f.category)));

  const renderIcon = (status: 'full' | 'partial' | 'none') => {
    switch (status) {
      case 'full': return <div className="flex justify-center"><Check className="text-emerald-500" size={20} /></div>;
      case 'partial': return <div className="flex justify-center"><Minus className="text-amber-500" size={20} /></div>;
      case 'none': return <div className="flex justify-center"><X className="text-gray-300" size={20} /></div>;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">Feature Matrix</h3>
        <p className="text-sm text-gray-500">Cross-comparison of core capabilities</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Features</th>
              {competitors.map(c => (
                <th key={c.id} className="px-6 py-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <img src={c.logo} alt={c.name} className="w-8 h-8 rounded-md object-cover" />
                    <span className="text-xs font-bold text-gray-900 truncate max-w-[80px]">{c.name}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.map(category => (
              <React.Fragment key={category}>
                <tr className="bg-gray-50/50">
                  {/* Fixed syntax error: closing tag must be </td> instead of </div> */}
                  <td colSpan={competitors.length + 1} className="px-6 py-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50/30">
                    {category}
                  </td>
                </tr>
                {features.filter(f => f.category === category).map(feature => (
                  <tr key={feature.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-700">{feature.name}</td>
                    {competitors.map(c => (
                      <td key={`${c.id}-${feature.id}`} className="px-6 py-4">
                        {renderIcon(c.features[feature.id] || 'none')}
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonMatrix;
