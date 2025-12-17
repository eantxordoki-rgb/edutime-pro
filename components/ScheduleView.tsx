import React, { useState } from 'react';
import { Filter, ChevronLeft, ChevronRight, User, GraduationCap, MapPin } from 'lucide-react';
import { WEEK_DAYS, TIME_SLOTS, MOCK_SCHEDULE } from '../constants';
import { ScheduleBlock } from '../types';

const ScheduleView: React.FC = () => {
  const [filterType, setFilterType] = useState<'professor' | 'classroom' | 'group'>('group');
  const [filterValue, setFilterValue] = useState('');

  // Helper to determine if a block should be visible based on current filters
  const isVisible = (block: ScheduleBlock) => {
    const search = filterValue.toLowerCase();
    if (filterType === 'professor') return block.professor.toLowerCase().includes(search);
    if (filterType === 'classroom') return block.classroom.toLowerCase().includes(search);
    if (filterType === 'group') return block.group.toLowerCase().includes(search);
    return true;
  };

  const getPositionStyle = (startTime: string, endTime: string) => {
    const startHour = parseInt(startTime.split(':')[0]);
    const startMin = parseInt(startTime.split(':')[1]);
    const endHour = parseInt(endTime.split(':')[0]);
    const endMin = parseInt(endTime.split(':')[1]);

    // Grid starts at 8:00 (Row 1). Each hour is 2 rows (30 mins each).
    // 8:00 is row 2 (header is row 1).
    const startRow = (startHour - 8) * 2 + 2 + (startMin / 30);
    const durationMins = (endHour * 60 + endMin) - (startHour * 60 + startMin);
    const spanRows = durationMins / 30;

    return {
      gridRowStart: startRow,
      gridRowEnd: `span ${spanRows}`,
    };
  };

  const getDayColumn = (day: string) => {
    return WEEK_DAYS.indexOf(day) + 2; // +1 for grid index, +1 for time column
  };

  return (
    <div className="p-6 h-full flex flex-col animate-in slide-in-from-right-4 duration-500">
      {/* Header & Controls */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Gestión de Horarios</h2>
          <p className="text-slate-400">Visualiza horarios por grupo, profesor o aula.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 bg-slate-800 p-2 rounded-xl border border-slate-700/50 shadow-lg">
          <div className="flex items-center gap-2 px-2 text-slate-400">
             <Filter size={18} />
             <span className="text-sm font-medium">Filtrar por:</span>
          </div>
          
          <div className="flex bg-slate-900 rounded-lg p-1">
            <button 
              onClick={() => setFilterType('group')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filterType === 'group' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Grupo
            </button>
            <button 
              onClick={() => setFilterType('professor')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filterType === 'professor' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Profesor
            </button>
            <button 
              onClick={() => setFilterType('classroom')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filterType === 'classroom' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Aula
            </button>
          </div>

          <input 
            type="text" 
            placeholder={`Buscar ${filterType}...`}
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
            className="bg-slate-900 border-none rounded-lg px-3 py-1.5 text-sm text-white focus:ring-2 focus:ring-blue-500 min-w-[150px]"
          />

          <div className="w-px h-6 bg-slate-700 mx-1 hidden sm:block"></div>

          <div className="flex items-center gap-1">
            <button className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors">
              <ChevronLeft size={20} />
            </button>
            <span className="text-sm font-medium text-white px-2">Oct 23 - 27</span>
             <button className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-slate-800 rounded-2xl border border-slate-700/50 shadow-lg overflow-auto relative custom-scrollbar">
        <div className="min-w-[800px] p-4">
          <div className="grid grid-cols-[80px_repeat(5,1fr)] gap-2">
            
            {/* Header Row */}
            <div className="text-center py-2"></div> {/* Empty corner */}
            {WEEK_DAYS.map(day => (
              <div key={day} className="text-center py-3">
                <span className="text-slate-300 font-semibold block">{day}</span>
              </div>
            ))}

            {/* Time Slots & Grid Lines */}
            {/* We are creating a background grid. 
                Using a dense grid layout where children are placed explicitly. */}
            <div className="contents relative">
                {/* Time Labels */}
                {TIME_SLOTS.map((time, index) => (
                  <React.Fragment key={time}>
                     <div 
                        className="text-right pr-4 text-xs text-slate-500 font-medium -mt-2.5 h-[60px]" 
                        style={{ gridColumn: 1, gridRow: index * 2 + 2 }}
                     >
                        {time}
                     </div>
                     {/* Horizontal Lines */}
                     <div 
                        className="col-span-5 border-t border-slate-700/30 w-full h-0" 
                        style={{ gridColumn: '2 / span 5', gridRow: index * 2 + 2 }}
                     />
                  </React.Fragment>
                ))}
            </div>

            {/* Schedule Blocks */}
            {MOCK_SCHEDULE.filter(isVisible).map((block) => {
               const style = getPositionStyle(block.startTime, block.endTime);
               const col = getDayColumn(block.day);

               return (
                 <div
                    key={block.id}
                    className={`
                      ${block.color} 
                      rounded-lg p-2 m-1 shadow-md border border-white/10 hover:brightness-110 cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between overflow-hidden relative group
                    `}
                    style={{
                      gridColumn: col,
                      ...style
                    }}
                 >
                    <div>
                      <h4 className="font-bold text-white text-xs lg:text-sm leading-tight mb-1">{block.subject}</h4>
                      <div className="flex items-center gap-1 text-[10px] lg:text-xs text-white/80">
                         <User size={10} /> 
                         <span className="truncate">{block.professor}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-end mt-1">
                      <div className="flex items-center gap-1 text-[10px] lg:text-xs bg-black/20 px-1.5 py-0.5 rounded backdrop-blur-sm text-white/90">
                         <MapPin size={10} />
                         <span>{block.classroom}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] lg:text-xs text-white/70">
                        <GraduationCap size={10} />
                        <span>{block.group}</span>
                      </div>
                    </div>
                    
                    {/* Tooltip hint/Detail view could go here */}
                 </div>
               );
            })}
            
            {/* Background vertical dividers */}
             {WEEK_DAYS.map((_, i) => (
                <div 
                    key={`div-${i}`} 
                    className="border-r border-slate-700/30 h-full w-0 absolute top-10 bottom-0 pointer-events-none"
                    style={{ left: `calc(80px + ${(i + 1) * ((100 - (8000/window.innerWidth)) / 5)}% )` }} // Approximation for visual dividers
                ></div>
             ))}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;