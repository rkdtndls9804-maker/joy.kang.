import React, { useRef } from 'react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { EditableText } from './EditableText';
import { motion } from 'motion/react';
import { Image as ImageIcon, Trash2, Plus, ArrowRight, Target, Zap, Layout, BarChart3, Lightbulb, Award } from 'lucide-react';
import { cn } from '../lib/utils';

interface CampaignProps {
  id: string;
  campaign: any;
  onUpdate: (updatedCampaign: any) => void;
  onRemove: () => void;
}

export const CampaignPanel: React.FC<CampaignProps> = ({ id, campaign, onUpdate, onRemove }) => {
  const { isEditMode } = usePortfolioStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdate = (field: string, value: any) => {
    onUpdate({ ...campaign, [field]: value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const images = [...(campaign.images || []), reader.result as string];
        handleUpdate('images', images);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index: number) => {
    const images = (campaign.images || []).filter((_: any, i: number) => i !== index);
    handleUpdate('images', images);
  };

  return (
    <div className="relative mb-24 group/campaign">
      {isEditMode && (
        <button 
          onClick={onRemove}
          className="absolute -right-4 -top-4 w-8 h-8 bg-red-50 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover/campaign:opacity-100 transition-opacity hover:bg-red-500 hover:text-white shadow-sm z-20"
        >
          <Trash2 size={16} />
        </button>
      )}

      <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm flex flex-col xl:flex-row min-h-[600px]">
        {/* Left: Text Storytelling */}
        <div className="xl:w-1/2 p-8 md:p-16 flex flex-col">
          <div className="mb-12">
            <EditableText 
              value={campaign.title} 
              onSave={(v) => handleUpdate('title', v)}
              className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4 break-words"
              placeholder="Campaign Title"
            />
            <EditableText 
              value={campaign.summary} 
              onSave={(v) => handleUpdate('summary', v)}
              className="text-lg text-indigo-600 font-bold leading-tight mb-4 break-words"
              placeholder="Short Summary"
            />
            <div className="flex items-center gap-4 mt-6">
              <EditableText 
                value={campaign.link || ""} 
                onSave={(v) => handleUpdate('link', v)}
                className="text-[10px] font-bold text-slate-400 truncate max-w-[200px]"
                placeholder="https://external-link.com"
              />
              {campaign.link && (
                <a 
                  href={campaign.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-indigo-600 transition-colors flex items-center gap-2"
                >
                  Visit Project <ArrowRight size={12} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-12 flex-1">
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-400">
                  <Target size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">문제 상황</h4>
                  <EditableText 
                    value={campaign.problem} 
                    onSave={(v) => handleUpdate('problem', v)}
                    className="text-base text-slate-600 font-medium leading-relaxed"
                    isTextArea
                  />
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-400">
                  <Plus size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">전략</h4>
                  <EditableText 
                    value={campaign.strategy} 
                    onSave={(v) => handleUpdate('strategy', v)}
                    className="text-base text-slate-600 font-medium leading-relaxed"
                    isTextArea
                  />
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0 text-indigo-400">
                  <ArrowRight size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">실행</h4>
                  <EditableText 
                    value={campaign.whatIDid} 
                    onSave={(v) => handleUpdate('whatIDid', v)}
                    className="text-base text-slate-600 font-medium leading-relaxed"
                    isTextArea
                  />
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-400">
                  <Award size={18} />
                </div>
                <div className="flex-1">
                  <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4">성과</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {(campaign.kpis || []).map((kpi: any, idx: number) => (
                      <div key={idx} className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                        <EditableText 
                          value={kpi.value} 
                          onSave={(v) => {
                            const newKpis = [...campaign.kpis];
                            newKpis[idx].value = v;
                            handleUpdate('kpis', newKpis);
                          }}
                          className="text-2xl font-black text-indigo-600 mb-1"
                        />
                        <EditableText 
                          value={kpi.label} 
                          onSave={(v) => {
                            const newKpis = [...campaign.kpis];
                            newKpis[idx].label = v;
                            handleUpdate('kpis', newKpis);
                          }}
                          className="text-[10px] font-black text-slate-400 uppercase tracking-widest"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100">
                 <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4">인사이트</h4>
                 <EditableText 
                   value={campaign.insights} 
                   onSave={(v) => handleUpdate('insights', v)}
                   className="text-sm text-slate-700 font-black italic leading-relaxed"
                   placeholder="Key takeaway..."
                 />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visuals & Images */}
        <div className="xl:w-1/2 bg-slate-50 p-8 md:p-12 border-l border-slate-200 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">프로젝트 시각 자료</h4>
            {isEditMode && (
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-lg shadow-indigo-200 flex items-center gap-2"
              >
                <ImageIcon size={14} /> 이미지 업로드
              </button>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              className="hidden" 
              accept="image/*" 
            />
          </div>

          <div className="flex-1 grid grid-cols-2 gap-4">
            {(campaign.images || []).length > 0 ? (
              (campaign.images || []).map((img: string, idx: number) => (
                <div key={idx} className="relative group/img aspect-video rounded-2xl overflow-hidden shadow-sm border border-slate-200">
                  <img src={img} alt="Campaign Visual" className="w-full h-full object-cover" />
                  {isEditMode && (
                    <button 
                      onClick={() => removeImage(idx)}
                      className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              ))
            ) : (
              <div className="col-span-2 bg-white/50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 p-12">
                <ImageIcon size={48} className="mb-4 opacity-20" />
                <p className="text-sm font-bold uppercase tracking-widest opacity-50">No Campaign Visuals Yet</p>
              </div>
            )}
          </div>

          <div className="mt-12 bg-white/80 backdrop-blur-md p-8 rounded-[2rem] border border-white shadow-sm">
            <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4">Strategic Insight</h4>
            <EditableText 
              value={campaign.insights} 
              onSave={(v) => handleUpdate('insights', v)}
              className="text-sm text-slate-700 font-bold italic leading-relaxed"
              placeholder="Key takeaway from this project..."
            />
          </div>
        </div>
      </div>
    </div>
  );
};
