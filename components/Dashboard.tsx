import React, { useState, useMemo } from 'react';
import { Calculator, Calendar as CalendarIcon, ChevronLeft, ChevronRight, X, Clock, User, ChevronDown } from 'lucide-react';
import { SCHEDULE_TEMPLATES, PROFESSORS } from '../constants';
import { ScheduleTemplate } from '../types';

// Type for storing assigned schedule to a date string 'YYYY-MM-DD'
type AssignmentMap = Record<string, string>;

const Dashboard: React.FC = () => {
  // State to store which template ID is assigned to which date (GLOBAL for the school/all professors)
  const [assignments, setAssignments] = useState<AssignmentMap>({});
  
  // Selected Professor State (Visual only, as schedule is global per user request)
  const [selectedProfessorId, setSelectedProfessorId] = useState<string>(PROFESSORS[0].id);

  // State for the academic start year (e.g., 2023 means Sept 2023 - July 2024)
  const [startYear, setStartYear] = useState(2023);
  
  // Local state for templates to allow editing
  const [localTemplates, setLocalTemplates] = useState<ScheduleTemplate[]>(SCHEDULE_TEMPLATES);
  
  // State for the editing modal
  const [editingTemplate, setEditingTemplate] = useState<ScheduleTemplate | null>(null);

  // Calculate total hours based on assignments and CURRENT template values
  const totalPlannedHours = useMemo(() => {
    return Object.values(assignments).reduce((total, templateId) => {
      const template = localTemplates.find(t => t.id === templateId);
      return total + (template ? template.hours : 0);
    }, 0);
  }, [assignments, localTemplates]);

  // --- Helpers ---
  const calculateDuration = (start: string, end: string): number => {
    if (!start || !end) return 0;
    const [startH, startM] = start.split(':').map(Number);
    const [endH, endM] = end.split(':').map(Number);
    const diff = (endH + endM / 60) - (startH + startM / 60);
    return parseFloat(diff.toFixed(2));
  };

  // --- Drag & Drop Handlers ---

  const onDragStart = (e: React.DragEvent, templateId: string) => {
    e.dataTransfer.setData('templateId', templateId);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault(); 
    e.dataTransfer.dropEffect = 'copy';
  };

  const onDrop = (e: React.DragEvent, dateStr: string) => {
    e.preventDefault();
    const templateId = e.dataTransfer.getData('templateId');
    
    if (templateId) {
      if (templateId === 'clear') {
         const newAssignments = { ...assignments };
         delete newAssignments[dateStr];
         setAssignments(newAssignments);
      } else {
        setAssignments(prev => ({
          ...prev,
          [dateStr]: templateId
        }));
      }
    }
  };

  // --- Template Editing Handlers ---

  const handleTemplateClick = (template: ScheduleTemplate) => {
    if (template.id === 'clear') return; // Don't edit the clear tool
    if (template.id === 'holiday') return; // Don't edit holiday (always 0h)
    setEditingTemplate({ ...template }); // Copy to avoid direct mutation before save
  };

  const updateTemplateTime = (field: 'startTime' | 'endTime', value: string) => {
    if (!editingTemplate) return;
    
    const updated = { ...editingTemplate, [field]: value };
    
    // Recalculate hours if both times are present
    if (updated.startTime && updated.endTime) {
      const newHours = calculateDuration(updated.startTime, updated.endTime);
      updated.hours = newHours > 0 ? newHours : 0;
    }

    setEditingTemplate(updated);
  };

  const saveTemplateChanges = () => {
    if (!editingTemplate) return;
    setLocalTemplates(prev => 
      prev.map(t => t.id === editingTemplate.id ? editingTemplate : t)
    );
    setEditingTemplate(null);
  };

  // --- Calendar Generation ---

  const academicMonths = useMemo(() => {
    const months = [];
    for (let m = 8; m <= 11; m++) months.push({ year: startYear, month: m });
    for (let m = 0; m <= 6; m++) months.push({ year: startYear + 1, month: m });
    return months;
  }, [startYear]);

  const getDaysInMonth = (year: number, month: number) => {
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  return (
    <div className="p-6 space-y-6 h-full flex flex-col animate-in fade-in duration-500 relative">
      
      {/* --- Edit Modal --- */}
      {editingTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className={`h-2 w-full ${editingTemplate.colorBg}`}></div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Editar Horario</h3>
                  <p className="text-slate-400 text-sm">Define las horas para: <span className="text-white font-medium">{editingTemplate.label}</span></p>
                </div>
                <button onClick={() => setEditingTemplate(null)} className="text-slate-400 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Hora Inicio</label>
                  <input 
                    type="time" 
                    value={editingTemplate.startTime || ''} 
                    onChange={(e) => updateTemplateTime('startTime', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Hora Fin</label>
                  <input 
                    type="time" 
                    value={editingTemplate.endTime || ''} 
                    onChange={(e) => updateTemplateTime('endTime', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 flex items-center justify-between border border-slate-700/50 mb-6">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                     <Clock size={20} />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-300">Total Horas Diarias</span>
                   </div>
                 </div>
                 <span className="text-2xl font-bold text-white font-mono">{editingTemplate.hours.toFixed(1)}h</span>
              </div>

              <button 
                onClick={saveTemplateChanges}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20"
              >
                Confirmar Cambios
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Top Panel --- */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700/50 shadow-lg p-6 flex flex-col lg:flex-row gap-8 items-start justify-between sticky top-0 z-30">
        
        {/* Title & Year Selector */}
        <div className="flex flex-col gap-4 min-w-[280px]">
           <div>
             <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-2">
               <CalendarIcon size={24} className="text-blue-500" />
               Planificador Global
             </h2>
             
             {/* Controls Row */}
             <div className="flex flex-col gap-2">
                 {/* Year Selector */}
                 <div className="flex items-center gap-2 bg-slate-900 rounded-lg p-1 border border-slate-700 w-full justify-between">
                    <button 
                      onClick={() => setStartYear(prev => prev - 1)}
                      className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <span className="text-sm font-bold text-white px-2">
                      Curso {startYear} - {startYear + 1}
                    </span>
                    <button 
                      onClick={() => setStartYear(prev => prev + 1)}
                      className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                 </div>

                 {/* Professor Selector */}
                 <div className="relative group w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User size={16} className="text-slate-400" />
                    </div>
                    <select
                        value={selectedProfessorId}
                        onChange={(e) => setSelectedProfessorId(e.target.value)}
                        className="block w-full pl-9 pr-8 py-2 text-sm bg-slate-900 border border-slate-700 rounded-lg text-white appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none cursor-pointer hover:bg-slate-850 transition-colors"
                    >
                        {PROFESSORS.map(prof => (
                            <option key={prof.id} value={prof.id}>{prof.name}</option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none text-slate-500">
                        <ChevronDown size={14} />
                    </div>
                 </div>
             </div>
           </div>

           <div className="bg-slate-900 rounded-xl p-3 border border-slate-700 flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <Calculator size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Horas Planificadas</p>
                <p className="text-2xl font-bold text-white font-mono">{totalPlannedHours.toFixed(1)} <span className="text-sm text-slate-500 font-sans font-medium">hrs</span></p>
              </div>
           </div>
        </div>

        {/* Draggable Palette */}
        <div className="flex-1 w-full">
           <p className="text-sm text-slate-400 mb-3 flex items-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
             Arrastra al calendario (Aplica a todos, visualizando {PROFESSORS.find(p => p.id === selectedProfessorId)?.name}):
           </p>
           <div className="flex flex-wrap gap-3">
             {localTemplates.map((template) => (
               <div
                 key={template.id}
                 draggable
                 onDragStart={(e) => onDragStart(e, template.id)}
                 onClick={() => handleTemplateClick(template)}
                 className={`
                   cursor-grab active:cursor-grabbing hover:scale-105 transition-transform
                   px-4 py-3 rounded-xl border-2 shadow-sm flex flex-col items-center min-w-[100px] relative group
                   ${template.colorBg} ${template.colorBorder}
                 `}
               >
                 <span className={`font-bold text-sm ${template.colorText}`}>{template.label}</span>
                 {template.id !== 'clear' && (
                    <>
                        <span className={`text-xs opacity-90 font-mono mt-1 ${template.colorText}`}>
                            {template.id === 'holiday' ? '0h' : `${template.startTime} - ${template.endTime}`}
                        </span>
                        {template.id !== 'holiday' && (
                          <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="bg-black/20 rounded-full p-0.5">
                                  <Clock size={10} className={template.colorText} />
                              </div>
                          </div>
                        )}
                    </>
                 )}
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* --- Annual Calendar Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
        {academicMonths.map(({ year, month }) => {
          const days = getDaysInMonth(year, month);
          const monthName = new Date(year, month).toLocaleString('es-ES', { month: 'long' });
          const firstDayIndex = days[0].getDay() === 0 ? 6 : days[0].getDay() - 1; // Mon=0 adjustment

          return (
            <div key={`${year}-${month}`} className="bg-slate-800 rounded-xl border border-slate-700/50 p-4 break-inside-avoid">
              <h3 className="text-center font-bold text-white capitalize mb-4 pb-2 border-b border-slate-700">
                {monthName} <span className="text-slate-500 text-sm ml-1">{year}</span>
              </h3>
              
              <div className="grid grid-cols-7 gap-1 text-center">
                {/* Weekday Headers */}
                {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(d => (
                  <div key={d} className="text-xs font-bold text-slate-500 mb-1">{d}</div>
                ))}

                {/* Blanks */}
                {Array(firstDayIndex).fill(null).map((_, i) => (
                   <div key={`b-${i}`} className="aspect-square"></div>
                ))}

                {/* Days */}
                {days.map(date => {
                   const dateStr = date.toISOString().split('T')[0]; // YYYY-MM-DD
                   const assignmentId = assignments[dateStr];
                   const assignedTemplate = localTemplates.find(t => t.id === assignmentId);
                   const isWeekend = date.getDay() === 0 || date.getDay() === 6;

                   return (
                     <div
                       key={dateStr}
                       onDragOver={onDragOver}
                       onDrop={(e) => onDrop(e, dateStr)}
                       className={`
                         aspect-square rounded-lg flex flex-col items-center justify-center transition-all relative overflow-hidden group/day
                         ${assignedTemplate 
                            ? `${assignedTemplate.colorBg} ${assignedTemplate.colorText} shadow-sm border border-white/20` 
                            : isWeekend 
                               ? 'bg-slate-900/30 text-slate-600' 
                               : 'bg-slate-900 text-slate-300 hover:bg-slate-700 border border-slate-800'
                         }
                       `}
                       title={assignedTemplate ? `${assignedTemplate.label} (${assignedTemplate.hours}h)` : 'Sin asignar'}
                     >
                       <span className="text-sm font-medium relative z-10">{date.getDate()}</span>
                       {assignedTemplate && assignedTemplate.id !== 'holiday' && (
                           <span className="text-[9px] font-mono opacity-80 -mt-1 scale-0 group-hover/day:scale-100 transition-transform absolute bottom-1">
                               {assignedTemplate.hours}h
                           </span>
                       )}
                     </div>
                   );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;