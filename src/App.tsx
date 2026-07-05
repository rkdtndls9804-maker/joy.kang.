import React from 'react';
import { motion } from 'motion/react';
import { FloatingSphere } from './components/FloatingSphere';
import { EditableText } from './components/EditableText';
import { usePortfolioStore, initialData } from './store/usePortfolioStore';
import { AdminControls } from './components/AdminControls';
import { SectionControls, AddSectionButton } from './components/SectionBuilder';
import { CampaignPanel } from './components/CampaignPanel';
import { 
  BarChart3, 
  TrendingUp, 
  Cpu, 
  Mail, 
  Phone, 
  Award,
  Target,
  Plus,
  ArrowRight,
  X
} from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const { data, updateData, isEditMode, updateSection } = usePortfolioStore();

  if (!data) return null;

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const renderSection = (section: any, index: number) => {
    switch (section.type) {
      case 'experience':
        return (
          <div className="grid gap-8">
            {section.content.map((item: any, idx: number) => (
              <div 
                key={item.id || idx}
                className="bg-white border border-slate-200 p-10 rounded-[2.5rem] shadow-sm group/item hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)] transition-all relative"
              >
                {isEditMode && (
                  <button 
                    onClick={() => {
                      const newContent = section.content.filter((_: any, i: number) => i !== idx);
                      updateSection(section.id, newContent);
                    }}
                    className="absolute -right-2 -top-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-opacity z-10"
                  >
                    ×
                  </button>
                )}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div>
                    <EditableText 
                      value={item.company} 
                      onSave={(v) => {
                        const newContent = [...section.content];
                        newContent[idx].company = v;
                        updateSection(section.id, newContent);
                      }}
                      className="text-3xl font-black text-slate-900 mb-1"
                    />
                    <div className="flex items-center gap-3">
                      <EditableText 
                        value={item.role} 
                        onSave={(v) => {
                          const newContent = [...section.content];
                          newContent[idx].role = v;
                          updateSection(section.id, newContent);
                        }}
                        className="text-sm font-bold text-indigo-600"
                      />
                      <span className="text-slate-300">·</span>
                      <EditableText 
                        value={item.period} 
                        onSave={(v) => {
                          const newContent = [...section.content];
                          newContent[idx].period = v;
                          updateSection(section.id, newContent);
                        }}
                        className="text-xs font-medium text-slate-400"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(item.keywords || []).map((kw: string, i: number) => (
                      <div key={i} className="relative group/kw">
                        <EditableText 
                          value={kw} 
                          onSave={(v) => {
                            const newContent = [...section.content];
                            newContent[idx].keywords[i] = v;
                            updateSection(section.id, newContent);
                          }}
                          className="text-[10px] font-black px-3 py-1 bg-slate-50 text-slate-500 rounded-full border border-slate-100"
                        />
                        {isEditMode && (
                          <button 
                            onClick={() => {
                              const newContent = [...section.content];
                              newContent[idx].keywords = item.keywords.filter((_: any, k: number) => k !== i);
                              updateSection(section.id, newContent);
                            }}
                            className="absolute -right-1 -top-1 w-3 h-3 bg-red-500 text-white rounded-full text-[6px] flex items-center justify-center opacity-0 group-hover/kw:opacity-100"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                    {isEditMode && (
                      <button 
                        onClick={() => {
                          const newContent = [...section.content];
                          newContent[idx].keywords = [...item.keywords, "New Keyword"];
                          updateSection(section.id, newContent);
                        }}
                        className="text-[10px] font-black px-3 py-1 border border-dashed border-indigo-200 text-indigo-400 rounded-full"
                      >
                        +
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">주요 성과 및 업무</h4>
                  <EditableText 
                    value={item.desc} 
                    onSave={(v) => {
                      const newContent = [...section.content];
                      newContent[idx].desc = v;
                      updateSection(section.id, newContent);
                    }}
                    className="text-base text-slate-600 leading-relaxed whitespace-pre-line"
                    isTextArea
                  />
                </div>
              </div>
            ))}
          </div>
        );
      case 'campaigns':
        return (
          <div className="space-y-12">
            {section.content.map((camp: any, idx: number) => (
              <CampaignPanel 
                key={camp.id || idx}
                id={camp.id}
                campaign={camp}
                onUpdate={(updated) => {
                  const newContent = [...section.content];
                  newContent[idx] = updated;
                  updateSection(section.id, newContent);
                }}
                onRemove={() => {
                  const newContent = section.content.filter((_: any, i: number) => i !== idx);
                  updateSection(section.id, newContent);
                }}
              />
            ))}
            {isEditMode && (
              <button 
                onClick={() => {
                  const newCamp = { id: Math.random().toString(), title: "Title", summary: "Summary", problem: "...", strategy: "...", whatIDid: "...", kpis: [], insights: "...", images: [] };
                  updateSection(section.id, [...section.content, newCamp]);
                }}
                className="w-full py-12 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-400 hover:border-indigo-400 hover:text-indigo-400 transition-all group"
              >
                <div className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Plus />
                </div>
                <span className="font-bold uppercase tracking-widest">Create New Cinematic Campaign Case Study</span>
              </button>
            )}
          </div>
        );
      case 'identity':
        const isGridSection = section.id === 'identity';
        const isEduSection = section.id === 'education' || section.id === 'activities';
        
        return (
          <div className={cn(
            "grid gap-8",
            isGridSection ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
          )}>
            {section.content.map((id: any, idx: number) => (
              <div 
                key={idx} 
                className={cn(
                  "bg-white border border-slate-200 p-10 rounded-[2.5rem] shadow-sm hover:translate-y-[-4px] transition-all group/item relative",
                  isGridSection ? "hover:shadow-[0_20px_50px_rgba(165,180,252,0.1)]" : "hover:shadow-md"
                )}
              >
                {isEditMode && (
                  <button 
                    onClick={() => {
                      const newContent = section.content.filter((_: any, i: number) => i !== idx);
                      updateSection(section.id, newContent);
                    }}
                    className="absolute -right-2 -top-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-opacity z-10"
                  >
                    ×
                  </button>
                )}
                
                <div className="mb-6 flex items-center justify-between">
                   <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-xs">
                     {isEduSection ? (
                       <EditableText 
                         value={id.title.split(' ')[0]} 
                         onSave={(v) => {
                           const newContent = [...section.content];
                           newContent[idx].title = v + " " + id.title.split(' ').slice(1).join(' ');
                           updateSection(section.id, newContent);
                         }}
                       />
                     ) : (
                       `0${idx + 1}`
                     )}
                   </div>
                   {!isGridSection && id.title.includes('⭐') && (
                     <div className="px-3 py-1 bg-amber-50 text-amber-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-amber-100">최우수 선정</div>
                   )}
                </div>

                <EditableText 
                  value={id.title} 
                  onSave={(v) => {
                    const newContent = [...section.content];
                    newContent[idx].title = v;
                    updateSection(section.id, newContent);
                  }}
                  className="text-2xl font-black text-slate-900 mb-4 block"
                  placeholder="Title"
                />
                
                <EditableText 
                  value={id.desc} 
                  onSave={(v) => {
                    const newContent = [...section.content];
                    newContent[idx].desc = v;
                    updateSection(section.id, newContent);
                  }}
                  className="text-sm text-slate-500 leading-relaxed font-medium whitespace-pre-line"
                  placeholder="Description"
                  isTextArea
                />
              </div>
            ))}
          </div>
        );
      case 'skills-tools':
        const skillsData = section.content;
        const activeTab = skillsData.activeTab || 'media';
        const items = activeTab === 'media' ? skillsData.media : skillsData.tools;
        
        return (
          <div className="space-y-12">
            <div className="flex gap-4">
               <button 
                onClick={() => {
                  const newContent = { ...section.content, activeTab: 'media' };
                  updateSection(section.id, newContent);
                }}
                className={cn(
                  "px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                  activeTab === 'media' 
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                    : "bg-white border border-slate-200 text-slate-400 hover:bg-slate-50"
                )}
               >
                 ⚡ 운영 매체
               </button>
               <button 
                onClick={() => {
                  const newContent = { ...section.content, activeTab: 'tools' };
                  updateSection(section.id, newContent);
                }}
                className={cn(
                  "px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                  activeTab === 'tools' 
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                    : "bg-white border border-slate-200 text-slate-400 hover:bg-slate-50"
                )}
               >
                 ⚒️ 활용 툴
               </button>
            </div>
            
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-3 md:gap-4">
              {items.map((item: any, i: number) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="aspect-square bg-white border border-slate-100 rounded-2xl shadow-[4px_4px_10px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center p-2 hover:shadow-md hover:translate-y-[-2px] transition-all group relative overflow-hidden"
                >
                   <div className={cn(
                     "w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs mb-1.5 shadow-sm",
                     item.color === 'indigo' ? "bg-indigo-50 text-indigo-600" :
                     item.color === 'sky' ? "bg-sky-50 text-sky-600" :
                     item.color === 'green' ? "bg-green-50 text-green-600" :
                     item.color === 'yellow' ? "bg-amber-50 text-amber-600" :
                     item.color === 'emerald' ? "bg-emerald-50 text-emerald-600" :
                     item.color === 'orange' ? "bg-orange-50 text-orange-600" :
                     item.color === 'purple' ? "bg-purple-50 text-purple-600" :
                     item.color === 'blue' ? "bg-blue-50 text-blue-600" :
                     item.color === 'red' ? "bg-red-50 text-red-600" :
                     item.color === 'pink' ? "bg-pink-50 text-pink-600" :
                     "bg-slate-50 text-slate-400"
                   )}>
                     {item.icon}
                   </div>
                   <span className="text-[8px] font-black text-slate-500 uppercase tracking-tight text-center break-words w-full px-1">
                     {item.name}
                   </span>
                   {isEditMode && (
                     <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const newList = [...items];
                        newList.splice(i, 1);
                        const newContent = { ...section.content };
                        if (activeTab === 'media') newContent.media = newList;
                        else newContent.tools = newList;
                        updateSection(section.id, newContent);
                      }}
                      className="absolute top-0 right-0 p-1 bg-red-500 text-white rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity"
                     >
                       <X size={8} />
                     </button>
                   )}
                </motion.div>
              ))}
              {isEditMode && (
                <button 
                  onClick={() => {
                    const newItem = { icon: 'NEW', name: 'New Item', color: 'slate' };
                    const newContent = { ...section.content };
                    if (activeTab === 'media') newContent.media = [...items, newItem];
                    else newContent.tools = [...items, newItem];
                    updateSection(section.id, newContent);
                  }}
                  className="aspect-square border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-slate-300 hover:border-indigo-300 hover:text-indigo-300 transition-all font-bold text-xs"
                >
                  <Plus size={16} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(skillsData.stats || []).map((stat: any, i: number) => (
                <div key={i} className="group relative bg-white border border-slate-200 p-8 rounded-[2rem] text-center shadow-sm hover:translate-y-[-4px] transition-all">
                  <EditableText 
                    value={stat.value} 
                    onSave={(v) => {
                      const newStats = [...skillsData.stats];
                      newStats[i].value = v;
                      updateSection(section.id, { ...section.content, stats: newStats });
                    }}
                    className="text-4xl font-black text-slate-900 mb-2 block"
                  />
                  <EditableText 
                    value={stat.label} 
                    onSave={(v) => {
                      const newStats = [...skillsData.stats];
                      newStats[i].label = v;
                      updateSection(section.id, { ...section.content, stats: newStats });
                    }}
                    className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]"
                  />
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <div className="p-4 bg-red-50 text-red-500 rounded">Unsupported Section Type</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <AdminControls />
      
      {/* Scroll to Top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-xl shadow-indigo-200 hover:scale-110 transition-all z-50 group"
      >
        <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <TrendingUp size={20} className="rotate-[-45deg]" />
        </motion.div>
      </button>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center">
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-indigo-100 shadow-sm shadow-indigo-50">
              <EditableText 
                value={data.navLabel || "Performance Marketer"} 
                onSave={(v) => updateData({ navLabel: v })}
                placeholder="PRO"
              />
            </div>
            <div className="font-black text-2xl tracking-tighter text-slate-900">
              <EditableText 
                value={data.navName} 
                onSave={(v) => updateData({ navName: v })}
                placeholder="YOUR NAME"
              />
            </div>
          </div>
          
          <div className="flex-1 flex justify-center overflow-x-auto no-scrollbar py-2 ml-12">
            <div className="flex items-center gap-8 text-xs font-black text-slate-400 uppercase tracking-widest">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] whitespace-nowrap opacity-50">목차 :</span>
              {data.sections.map((section, idx) => (
                <div key={section.id} className="group relative">
                  <a 
                    href={`#${section.id}`} 
                    onClick={(e) => scrollToSection(e, section.id)}
                    className="hover:text-indigo-600 transition-colors whitespace-nowrap"
                  >
                    {section.title}
                  </a>
                  <div className="absolute -bottom-2 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all"></div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="px-6 py-2 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-colors">
              Contact Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex flex-col justify-center pt-24 pb-32 px-12 overflow-hidden bg-slate-50/50">
        <FloatingSphere />
        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
              <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full mb-8 border border-indigo-100">
                Performance Marketer
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-12 break-words">
                <EditableText 
                  value={data.hero.title} 
                  onSave={(v) => updateData({ hero: { ...data.hero, title: v } })} 
                  placeholder="Hero Title"
                />
              </h1>
              <div className="text-xl text-slate-500 mb-12 leading-relaxed max-w-lg font-medium opacity-80">
                <EditableText 
                  value={data.hero.sub} 
                  onSave={(v) => updateData({ hero: { ...data.hero, sub: v } })} 
                  placeholder="Briefly explain your vision..."
                />
              </div>
              
              <div className="flex gap-4">
                <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-3xl text-sm font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:scale-105 transition-all">
                  Contact
                </a>
                <a href="#identity" onClick={(e) => scrollToSection(e, 'identity')} className="px-10 py-5 bg-white border border-slate-200 text-slate-900 rounded-3xl text-sm font-black uppercase tracking-widest hover:bg-slate-50 transition-all">
                  Project
                </a>
              </div>
            </motion.div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-indigo-200/20 blur-3xl rounded-full"></div>
            <div className="relative grid grid-cols-2 gap-6">
               <h3 className="col-span-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-6">My Identity</h3>
                {data.hero.stats.map((stat, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="bg-white p-8 rounded-[2.5rem] shadow-[20px_20px_60px_#e5e7eb,-20px_-20px_60px_#ffffff] border border-white flex flex-col justify-center group"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-slate-50 mb-6 flex items-center justify-center text-xl shadow-inner">
                      {idx === 0 ? '📈' : idx === 1 ? '⚡' : idx === 2 ? '📊' : '🎯'}
                    </div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                    <div className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                      <EditableText 
                        value={stat.value + stat.unit} 
                        onSave={(v) => {
                          const newStats = [...data.hero.stats];
                          // Simple parse for demo
                          newStats[idx].value = v.replace(/[^0-9.+%p]/g, '');
                          updateData({ hero: { ...data.hero, stats: newStats } });
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
           <span className="text-[8px] font-black uppercase tracking-[0.3em]">Scroll</span>
           <ArrowRight className="rotate-90" size={12} />
        </div>
      </header>


      {/* Dynamic Workspace Container */}
      <div className="max-w-7xl mx-auto pt-24 pb-40">
        {/* Workspace Body */}
        <main className="w-full">
          <AddSectionButton index={0} />
          
          {data.sections.map((section, idx) => (
            <React.Fragment key={section.id}>
              <motion.section 
                id={section.id} 
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative group px-12 py-24"
              >
                <SectionControls id={section.id} index={idx} />
                
                <div className="mb-12 flex items-center gap-4">
                  <div className="w-8 h-px bg-indigo-100"></div>
                  <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                    <EditableText 
                      value={section.title} 
                      onSave={(v) => {
                        const newSections = [...data.sections];
                        newSections[idx].title = v;
                        updateData({ sections: newSections });
                      }}
                      placeholder="SECTION TITLE"
                    />
                  </h3>
                </div>

                {renderSection(section, idx)}
              </motion.section>
              <AddSectionButton index={idx + 1} />
            </React.Fragment>
          ))}

          {/* Fixed Contact Footer */}
          <footer id="contact" className="px-12 py-40 bg-white relative mt-32 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.03),transparent)]"></div>
            <div className="max-w-4xl relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full mb-8">
                  Get in Touch
                </div>
                <h4 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-8">
                  <EditableText 
                    value={data.contact.title} 
                    onSave={(v) => updateData({ contact: { ...data.contact, title: v } })}
                    placeholder="CTA Title"
                  />
                </h4>
                <div className="text-xl text-slate-500 mb-20 font-medium max-w-xl leading-relaxed">
                  <EditableText 
                    value={data.contact.sub} 
                    onSave={(v) => updateData({ contact: { ...data.contact, sub: v } })}
                    placeholder="CTA Subtitle"
                  />
                </div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
                {/* Neumorphic Contact Cards */}
                <motion.div 
                  whileHover={{ y: -5 }}
                  onClick={() => {
                    navigator.clipboard.writeText(data.contact.phone);
                  }}
                  className="bg-white p-12 rounded-[3rem] shadow-[20px_20px_60px_#e5e7eb,-20px_-20px_60px_#ffffff] border border-white group cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-3xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">PHONE</div>
                      <div className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                        <EditableText 
                          value={data.contact.phone} 
                          onSave={(v) => updateData({ contact: { ...data.contact, phone: v } })}
                          placeholder="010-0000-0000"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus size={20} className="text-indigo-200 rotate-45" />
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -5 }}
                  onClick={() => {
                    navigator.clipboard.writeText(data.contact.email);
                  }}
                  className="bg-white p-12 rounded-[3rem] shadow-[20px_20px_60px_#e5e7eb,-20px_-20px_60px_#ffffff] border border-white group cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-3xl bg-violet-50 flex items-center justify-center text-violet-600 shadow-inner">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">EMAIL</div>
                      <div className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                        <EditableText 
                          value={data.contact.email} 
                          onSave={(v) => updateData({ contact: { ...data.contact, email: v } })}
                          placeholder="email@example.com"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus size={20} className="text-indigo-200 rotate-45" />
                  </div>
                </motion.div>
              </div>

              <div className="flex justify-center mb-24">
                 <button className="px-12 py-6 bg-indigo-600 text-white rounded-[2rem] text-sm font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:scale-105 transition-all flex items-center gap-3">
                   <Mail size={18} /> 이메일 보내기
                 </button>
              </div>

              <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">@ 2025 Joy Kang · Performance Marketer · AI × Data × Growth</div>
                <div className="flex gap-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">
                  <span className="hover:text-indigo-600 cursor-pointer transition-colors">LinkedIn</span>
                  <span className="hover:text-indigo-600 cursor-pointer transition-colors">Workspace</span>
                  <span className="hover:text-indigo-600 cursor-pointer transition-colors">Terms</span>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

