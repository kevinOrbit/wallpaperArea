import React from 'react';

interface MonitorProps {
  children: React.ReactNode;
}

const Monitor: React.FC<MonitorProps> = ({ children }) => {
  return (
    <div className="relative flex flex-col items-center w-full max-w-5xl mx-auto transform transition-transform duration-500 hover:scale-[1.01]">
      
      {/* Monitor Frame */}
      <div className="relative w-full aspect-video bg-gray-900 rounded-xl p-3 shadow-2xl border-2 border-gray-800 ring-1 ring-gray-700/50">
        
        {/* Webcam dot */}
        <div className="absolute top-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gray-700 rounded-full z-20 opacity-50"></div>

        {/* Screen Area (The actual content) */}
        <div className="relative w-full h-full bg-black overflow-hidden rounded-md cursor-default border border-gray-800">
           {/* Screen Glare Reflection (Subtle) */}
           <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none z-10"></div>
           {children}
        </div>

        {/* Manufacturer Logo Area */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-[8px] font-bold text-gray-600 tracking-widest uppercase opacity-60">
          SIMULATOR
        </div>
      </div>

      {/* Monitor Neck */}
      <div className="w-24 h-16 bg-gradient-to-b from-gray-800 to-gray-700 shadow-inner -mt-1 z-[-1]"></div>

      {/* Monitor Stand Base */}
      <div className="w-64 h-8 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 rounded-t-lg shadow-xl border-t border-white/20"></div>
      
      {/* Desk Shadow */}
      <div className="absolute -bottom-4 w-3/4 h-8 bg-black/20 blur-xl rounded-full z-[-2]"></div>
    </div>
  );
};

export default Monitor;