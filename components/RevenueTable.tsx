
import React, { useState } from 'react';
import { RevenueRecord } from '../types';
import { Globe, User, Share2, PlusCircle, Table, Check, X } from 'lucide-react';

interface RevenueTableProps {
  data: RevenueRecord[];
  onUpdateRecord: (id: string, updates: Partial<RevenueRecord>) => void;
}

const EditableCell: React.FC<{
  value: string | number;
  type?: 'text' | 'number' | 'date';
  onSave: (val: any) => void;
  className?: string;
  prefix?: string;
}> = ({ value, type = 'text', onSave, className = '', prefix = '' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  const handleBlur = () => {
    setIsEditing(false);
    onSave(tempValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleBlur();
    if (e.key === 'Escape') {
      setTempValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <input
        autoFocus
        type={type}
        value={tempValue}
        onChange={(e) => setTempValue(type === 'number' ? parseFloat(e.target.value) : e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`w-full p-1 bg-white border-2 border-indigo-500 rounded outline-none shadow-lg z-50 text-slate-900 font-bold ${className}`}
      />
    );
  }

  return (
    <div 
      onClick={() => setIsEditing(true)}
      className={`cursor-pointer hover:bg-slate-50 hover:ring-1 hover:ring-slate-200 rounded px-1 -mx-1 transition-all group/cell relative ${className}`}
    >
      {prefix}{type === 'number' ? Number(value).toLocaleString() : value}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover/cell:opacity-40 pointer-events-none">
        <Check size={10} />
      </div>
    </div>
  );
};

const RevenueTable: React.FC<RevenueTableProps> = ({ data, onUpdateRecord }) => {
  const getSourceStyle = (source: string) => {
    const s = source.toLowerCase();
    if (s.includes('airbnb')) return 'bg-rose-50 text-rose-700 border-rose-100';
    if (s.includes('vrbo')) return 'bg-blue-50 text-blue-700 border-blue-100';
    if (s.includes('marriott')) return 'bg-amber-50 text-amber-700 border-amber-100';
    if (s.includes('expedia')) return 'bg-indigo-50 text-indigo-700 border-indigo-100';
    if (s.includes('booking')) return 'bg-sky-50 text-sky-700 border-sky-100';
    if (s.includes('website')) return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    return 'bg-slate-50 text-slate-700 border-slate-100';
  };

  const getSourceIcon = (source: string) => {
    const s = source.toLowerCase();
    if (s.includes('website') || s.includes('direct')) return <Globe size={12} />;
    if (s.includes('repeat') || s.includes('owner')) return <User size={12} />;
    return <Share2 size={12} />;
  };

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden text-[12px]">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[2000px] table-fixed">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="sticky left-0 z-40 bg-slate-50 px-6 py-5 w-[140px] font-bold text-slate-800 uppercase tracking-widest text-[10px] border-r border-slate-100">
                Revenue
              </th>
              <th className="px-5 py-5 w-[110px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Sale Date</th>
              <th className="px-5 py-5 w-[140px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Location</th>
              <th className="px-5 py-5 w-[160px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Resort</th>
              <th className="sticky left-[140px] z-30 bg-slate-50 px-5 py-5 w-[150px] font-bold text-slate-800 uppercase tracking-widest text-[10px] border-r border-slate-100 shadow-[2px_0_5px_rgba(0,0,0,0.05)] whitespace-nowrap">
                Property
              </th>
              <th className="px-4 py-5 w-[70px] font-bold text-slate-400 uppercase tracking-widest text-[10px] text-center whitespace-nowrap">LOS</th>
              <th className="px-5 py-5 w-[110px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Arrival</th>
              <th className="px-5 py-5 w-[110px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Departure</th>
              <th className="px-6 py-5 w-[130px] font-bold text-indigo-600 uppercase tracking-widest text-[10px] bg-indigo-50/30 whitespace-nowrap">KBM ADR</th>
              <th className="px-6 py-5 w-[160px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Source</th>
              <th className="px-4 py-5 w-[100px] font-bold text-slate-400 uppercase tracking-widest text-[10px] text-center whitespace-nowrap">KBM Occ%</th>
              <th className="px-6 py-5 w-[160px] font-bold text-slate-800 uppercase tracking-widest text-[10px] bg-slate-100/50 whitespace-nowrap">Comp Unit</th>
              <th className="px-4 py-5 w-[100px] font-bold text-slate-400 uppercase tracking-widest text-[10px] text-center whitespace-nowrap">Comp Occ%</th>
              
              <th className="px-3 py-5 w-[90px] font-bold text-slate-400 uppercase tracking-widest text-[9px] text-center bg-slate-50/50">Airbnb</th>
              <th className="px-3 py-5 w-[90px] font-bold text-slate-400 uppercase tracking-widest text-[9px] text-center bg-slate-50/50">VRBO</th>
              <th className="px-3 py-5 w-[90px] font-bold text-slate-400 uppercase tracking-widest text-[9px] text-center bg-slate-50/50">Expedia</th>
              <th className="px-3 py-5 w-[90px] font-bold text-slate-400 uppercase tracking-widest text-[9px] text-center bg-slate-50/50">Booking</th>
              <th className="px-3 py-5 w-[90px] font-bold text-slate-400 uppercase tracking-widest text-[9px] text-center bg-slate-50/50">Website</th>
              
              <th className="px-6 py-5 w-[180px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Rate Bucket</th>
              <th className="px-5 py-5 w-[90px] font-bold text-slate-400 uppercase tracking-widest text-[10px] text-right whitespace-nowrap">Window</th>
              <th className="px-6 py-5 w-[160px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Arr Season</th>
              <th className="px-6 py-5 w-[160px] font-bold text-slate-400 uppercase tracking-widest text-[10px] whitespace-nowrap">Dep Season</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((record) => {
              const sourceStyle = getSourceStyle(record.bookingSource);
              return (
                <tr key={record.id} className="hover:bg-indigo-50/20 transition-all duration-150 group">
                  <td className="sticky left-0 z-20 bg-white group-hover:bg-indigo-50/20 px-6 py-4.5 font-extrabold text-slate-900 border-r border-slate-100 whitespace-nowrap">
                    <EditableCell 
                      value={record.revenue} 
                      type="number" 
                      prefix="$"
                      onSave={(val) => onUpdateRecord(record.id, { revenue: val, kbmAdr: val / record.los })} 
                    />
                  </td>
                  <td className="px-5 py-4.5 text-slate-500 font-medium whitespace-nowrap">
                    <EditableCell 
                      value={record.saleDate} 
                      type="date" 
                      onSave={(val) => onUpdateRecord(record.id, { saleDate: val })} 
                    />
                  </td>
                  <td className="px-5 py-4.5 text-slate-600 font-bold whitespace-nowrap">
                    <EditableCell 
                      value={record.location} 
                      onSave={(val) => onUpdateRecord(record.id, { location: val })} 
                    />
                  </td>
                  <td className="px-5 py-4.5 text-slate-500 whitespace-nowrap">
                    <EditableCell 
                      value={record.resort} 
                      onSave={(val) => onUpdateRecord(record.id, { resort: val })} 
                    />
                  </td>
                  <td className="sticky left-[140px] z-10 bg-white group-hover:bg-indigo-50/20 px-5 py-4.5 font-black text-slate-900 border-r border-slate-100 shadow-[2px_0_5px_rgba(0,0,0,0.02)] whitespace-nowrap">
                    <EditableCell 
                      value={record.property} 
                      onSave={(val) => onUpdateRecord(record.id, { property: val })} 
                    />
                  </td>
                  <td className="px-4 py-4.5 text-center font-bold text-slate-700 whitespace-nowrap">
                    <EditableCell 
                      value={record.los} 
                      type="number"
                      onSave={(val) => onUpdateRecord(record.id, { los: val, kbmAdr: record.revenue / val })} 
                    />
                  </td>
                  <td className="px-5 py-4.5 text-slate-600 font-medium whitespace-nowrap">
                    <EditableCell 
                      value={record.arrival} 
                      type="date"
                      onSave={(val) => onUpdateRecord(record.id, { arrival: val })} 
                    />
                  </td>
                  <td className="px-5 py-4.5 text-slate-600 font-medium whitespace-nowrap">
                    <EditableCell 
                      value={record.departure} 
                      type="date"
                      onSave={(val) => onUpdateRecord(record.id, { departure: val })} 
                    />
                  </td>
                  <td className="px-6 py-4.5 bg-indigo-50/10 font-black text-indigo-700 whitespace-nowrap">
                    ${record.kbmAdr.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4.5 whitespace-nowrap">
                    <span className={`px-3 py-1.5 rounded-full border flex items-center gap-2 w-fit font-bold tracking-tight ${sourceStyle}`}>
                      {getSourceIcon(record.bookingSource)}
                      <EditableCell 
                        value={record.bookingSource} 
                        onSave={(val) => onUpdateRecord(record.id, { bookingSource: val })} 
                      />
                    </span>
                  </td>
                  <td className="px-4 py-4.5 text-center text-slate-400 whitespace-nowrap">{record.kbmOcc}%</td>
                  <td className="px-6 py-4.5 bg-slate-50/50 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-slate-400 italic group-hover:text-indigo-500 transition-colors cursor-pointer">
                      <PlusCircle size={14} />
                      <EditableCell 
                        value={record.compUnit || "Assign Comp"} 
                        onSave={(val) => onUpdateRecord(record.id, { compUnit: val })} 
                      />
                    </div>
                  </td>
                  <td className="px-4 py-4.5 text-center text-slate-300 whitespace-nowrap">--</td>
                  
                  <td className="px-3 py-4.5 text-center border-l border-slate-50">
                    {record.bookingSource === 'Airbnb' && <div className="w-3 h-3 bg-rose-500 rounded-full mx-auto shadow-sm shadow-rose-200"></div>}
                  </td>
                  <td className="px-3 py-4.5 text-center border-l border-slate-50">
                    {record.bookingSource === 'VRBO' && <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto shadow-sm shadow-blue-200"></div>}
                  </td>
                  <td className="px-3 py-4.5 text-center border-l border-slate-50">
                    {record.bookingSource === 'Expedia' && <div className="w-3 h-3 bg-indigo-500 rounded-full mx-auto shadow-sm shadow-indigo-200"></div>}
                  </td>
                  <td className="px-3 py-4.5 text-center border-l border-slate-50">
                    {record.bookingSource === 'Booking.com' && <div className="w-3 h-3 bg-sky-500 rounded-full mx-auto shadow-sm shadow-sky-200"></div>}
                  </td>
                  <td className="px-3 py-4.5 text-center border-l border-slate-50">
                    {record.bookingSource === 'Website' && <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto shadow-sm shadow-emerald-200"></div>}
                  </td>
                  
                  <td className="px-6 py-4.5 font-bold text-slate-800 tracking-tight whitespace-nowrap">
                    <EditableCell 
                      value={record.rateBucket} 
                      onSave={(val) => onUpdateRecord(record.id, { rateBucket: val })} 
                    />
                  </td>
                  <td className="px-5 py-4.5 text-right font-medium text-slate-500 whitespace-nowrap">{record.bookingWindow}d</td>
                  <td className="px-6 py-4.5 whitespace-nowrap">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg font-bold text-[10px] uppercase">{record.arrivalSeason}</span>
                  </td>
                  <td className="px-6 py-4.5 whitespace-nowrap">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg font-bold text-[10px] uppercase">{record.departureSeason}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="p-32 text-center bg-white flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
            <Table size={40} />
          </div>
          <h4 className="text-xl font-black text-slate-900 mb-2">Revenue ledger empty</h4>
          <p className="text-slate-400 max-w-sm font-medium">No sales records imported. Head over to the 'Add Daily Sales' tab to sync your latest PMS data.</p>
        </div>
      )}
    </div>
  );
};

export default RevenueTable;
