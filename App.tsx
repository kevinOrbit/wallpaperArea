import React, { useState, useRef, useEffect } from 'react';
import Monitor from './components/Monitor';
import Icon from './components/Icon';
import { DesktopIconData, IconType } from './types';
import { generateWallpaper } from './services/geminiService';
import { Upload, Wand2, RefreshCcw, Layout, Image as ImageIcon, Loader2 } from 'lucide-react';

// Initial dummy data organized into 3 zones
const INITIAL_ICONS: DesktopIconData[] = [
  // Left Zone (Common Files)
  { id: '1', name: 'My Projects', type: IconType.FOLDER, x: 12, y: 15 },
  { id: '2', name: 'Resume.pdf', type: IconType.FILE_DOC, x: 12, y: 28 },
  { id: '3', name: 'Budget 2024', type: IconType.FILE_DOC, x: 12, y: 41 },
  { id: '4', name: 'Recycle Bin', type: IconType.TRASH, x: 12, y: 85 },

  // Right Top Zone (In Progress)
  { id: '5', name: 'Q4 Report', type: IconType.FILE_DOC, x: 75, y: 15 },
  { id: '6', name: 'Design_v2.png', type: IconType.FILE_IMAGE, x: 85, y: 15 },
  { id: '7', name: 'Meeting Notes', type: IconType.FILE_DOC, x: 75, y: 28 },
  { id: '8', name: 'Assets', type: IconType.FOLDER, x: 85, y: 28 },

  // Right Bottom Zone (Other Files)
  { id: '9', name: 'Old Photos', type: IconType.FOLDER, x: 75, y: 65 },
  { id: '10', name: 'Archive', type: IconType.FOLDER, x: 85, y: 65 },
  { id: '11', name: 'Setup.exe', type: IconType.FILE_DOC, x: 75, y: 78 },
];

const DEFAULT_WALLPAPER = "https://picsum.photos/1920/1080";

const App: React.FC = () => {
  const [wallpaper, setWallpaper] = useState<string>(DEFAULT_WALLPAPER);
  const [icons, setIcons] = useState<DesktopIconData[]>(INITIAL_ICONS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [showGuides, setShowGuides] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  // Ref for the screen container to calculate relative positions
  const screenRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setWallpaper(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Gemini Generation
  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      const generatedUrl = await generateWallpaper("Scenic nature view with clear organization zones");
      setWallpaper(generatedUrl);
    } catch (error) {
      alert("Failed to generate wallpaper. Please check API configuration.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Dragging Logic
  const handleMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setDraggingId(id);
    setIcons(prev => prev.map(icon => ({ ...icon, isSelected: icon.id === id })));
  };

  const handleScreenMouseMove = (e: React.MouseEvent) => {
    if (!draggingId || !screenRef.current) return;

    const rect = screenRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Constrain to 0-100%
    const constrainedX = Math.max(2, Math.min(98, x));
    const constrainedY = Math.max(2, Math.min(98, y));

    setIcons(prev => prev.map(icon => 
      icon.id === draggingId 
        ? { ...icon, x: constrainedX, y: constrainedY } 
        : icon
    ));
  };

  const handleScreenMouseUp = () => {
    setDraggingId(null);
  };

  // Reset Layout
  const resetLayout = () => {
    setIcons(INITIAL_ICONS);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-100 text-gray-800">
      
      <div className="mb-8 text-center max-w-2xl">
        <h1 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gray-700 to-gray-900">
          Partition Wallpaper Simulator
        </h1>
        <p className="text-gray-500">
          Upload your partitioned wallpaper to see how it organizes your desktop icons.
          Drag the folders to test the layout.
        </p>
      </div>

      {/* Monitor Display */}
      <Monitor>
        <div 
          ref={screenRef}
          className="relative w-full h-full select-none"
          onMouseMove={handleScreenMouseMove}
          onMouseUp={handleScreenMouseUp}
          onMouseLeave={handleScreenMouseUp}
        >
          {/* Wallpaper Layer */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
            style={{ backgroundImage: `url(${wallpaper})` }}
          />

          {/* Optional Guide Overlay */}
          {showGuides && (
            <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
              <div className="absolute left-0 top-0 w-[30%] h-full border-r-2 border-dashed border-white/50 bg-blue-500/20 flex items-center justify-center">
                <span className="text-white font-bold bg-black/20 px-2 py-1 rounded">Zone 1</span>
              </div>
              <div className="absolute right-0 top-0 w-[70%] h-[50%] border-b-2 border-dashed border-white/50 bg-green-500/20 flex items-center justify-center">
                <span className="text-white font-bold bg-black/20 px-2 py-1 rounded">Zone 2</span>
              </div>
              <div className="absolute right-0 bottom-0 w-[70%] h-[50%] bg-purple-500/20 flex items-center justify-center">
                <span className="text-white font-bold bg-black/20 px-2 py-1 rounded">Zone 3</span>
              </div>
            </div>
          )}

          {/* Icons Layer */}
          <div className="absolute inset-0 z-10">
            {icons.map(icon => (
              <Icon 
                key={icon.id} 
                data={icon} 
                onMouseDown={handleMouseDown} 
              />
            ))}
          </div>
        </div>
      </Monitor>

      {/* Controls Bar */}
      <div className="mt-12 bg-white p-4 rounded-2xl shadow-xl border border-gray-200 flex flex-wrap gap-4 items-center justify-center max-w-4xl w-full z-10">
        
        {/* Upload Button */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileUpload} 
          accept="image/*" 
          className="hidden" 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-gray-900/20"
        >
          <Upload size={18} />
          <span>Upload Wallpaper</span>
        </button>

        <div className="h-8 w-px bg-gray-300 mx-2"></div>

        {/* Generate Button (Gemini) */}
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border border-purple-200 text-purple-700 hover:bg-purple-50 transition-all ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
          <span>{isGenerating ? 'Generating...' : 'AI Generate'}</span>
        </button>

        {/* Toggle Guides */}
        <button 
          onClick={() => setShowGuides(!showGuides)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all ${showGuides ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
        >
          <Layout size={18} />
          <span>{showGuides ? 'Hide Guides' : 'Show Zones'}</span>
        </button>

        {/* Reset Icons */}
        <button 
          onClick={resetLayout}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
          title="Reset Icon Positions"
        >
          <RefreshCcw size={18} />
        </button>

      </div>

      <div className="mt-6 text-sm text-gray-400">
        Tip: Drag icons to test alignment with your wallpaper's partitions.
      </div>

    </div>
  );
};

export default App;