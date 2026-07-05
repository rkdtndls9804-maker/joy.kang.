import React from 'react';
import { Plus, Trash2, Copy, ArrowUp, ArrowDown, GripVertical } from 'lucide-react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { motion } from 'motion/react';

interface SectionControlsProps {
  id: string;
  index: number;
}

export const SectionControls: React.FC<SectionControlsProps> = ({ id, index }) => {
  const { isEditMode, removeSection, duplicateSection, moveSection } = usePortfolioStore();

  if (!isEditMode) return null;

  return (
    <div className="absolute -left-16 top-0 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-30">
      <div className="p-1.5 bg-white border border-slate-200 rounded-md text-slate-300 cursor-grab active:cursor-grabbing shadow-sm flex items-center justify-center">
        <GripVertical size={14} />
      </div>
      <button 
        onClick={() => moveSection(id, 'up')}
        title="Move Up"
        className="p-1.5 bg-white border border-slate-200 rounded-md text-slate-400 hover:text-indigo-600 hover:border-indigo-200 shadow-sm transition-colors"
      >
        <ArrowUp size={14} />
      </button>
      <button 
        onClick={() => moveSection(id, 'down')}
        title="Move Down"
        className="p-1.5 bg-white border border-slate-200 rounded-md text-slate-400 hover:text-indigo-600 hover:border-indigo-200 shadow-sm transition-colors"
      >
        <ArrowDown size={14} />
      </button>
      <div className="w-full h-px bg-slate-100 my-1"></div>
      <button 
        onClick={() => duplicateSection(id)}
        title="Duplicate"
        className="p-1.5 bg-white border border-slate-200 rounded-md text-slate-400 hover:text-indigo-600 hover:border-indigo-200 shadow-sm transition-colors"
      >
        <Copy size={14} />
      </button>
      <button 
        onClick={() => removeSection(id)}
        title="Delete"
        className="p-1.5 bg-white border border-red-100 rounded-md text-red-300 hover:text-red-500 hover:border-red-200 shadow-sm transition-colors"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
};

export const AddSectionButton: React.FC<{ index: number }> = ({ index }) => {
  const { isEditMode, addSection } = usePortfolioStore();
  const [showMenu, setShowMenu] = React.useState(false);

  if (!isEditMode) return <div className="h-4" />;

  const sectionTypes = [
    { type: 'identity', label: '핵심 가치 / 활동' },
    { type: 'skills-tools', label: '매체 & 도구' },
    { type: 'campaigns', label: '핵심 성과' },
    { type: 'experience', label: '회사 경력' },
    { type: 'text-block', label: '텍스트 블록' },
    { type: 'kpi-grid', label: 'KPI 그리드' },
  ];

  return (
    <div className="relative group/add flex justify-center py-4">
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/add:opacity-100 transition-opacity">
        <div className="w-full h-px bg-indigo-100"></div>
      </div>
      
      <button 
        onClick={() => setShowMenu(!showMenu)}
        className="relative z-10 w-8 h-8 rounded-full bg-white border border-indigo-100 text-indigo-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
      >
        <Plus size={18} />
      </button>

      {showMenu && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute top-12 z-50 bg-white border border-slate-200 p-2 rounded-xl shadow-2xl grid grid-cols-2 gap-1 w-64"
        >
          {sectionTypes.map((t) => (
            <button
              key={t.type}
              onClick={() => {
                addSection(t.type as any, index);
                setShowMenu(false);
              }}
              className="text-left px-3 py-2 text-xs font-bold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-colors"
            >
              {t.label}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
};
