import React from 'react';
import { Folder, FileImage, FileText, Trash2 } from 'lucide-react';
import { DesktopIconData, IconType } from '../types';

interface IconProps {
  data: DesktopIconData;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
}

const Icon: React.FC<IconProps> = ({ data, onMouseDown }) => {
  const { id, name, type, x, y, isSelected } = data;

  const getIcon = () => {
    switch (type) {
      case IconType.FOLDER:
        return <Folder className="w-8 h-8 text-blue-400 fill-blue-400/20" />;
      case IconType.FILE_IMAGE:
        return <FileImage className="w-8 h-8 text-purple-400" />;
      case IconType.FILE_DOC:
        return <FileText className="w-8 h-8 text-gray-200" />;
      case IconType.TRASH:
        return <Trash2 className="w-8 h-8 text-red-300" />;
      default:
        return <Folder className="w-8 h-8 text-blue-400" />;
    }
  };

  return (
    <div
      className={`absolute flex flex-col items-center justify-center p-2 w-20 rounded cursor-pointer select-none transition-colors duration-100 ${
        isSelected ? 'bg-blue-500/30 ring-1 ring-blue-400' : 'hover:bg-white/10'
      }`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)', // Center on coordinates
      }}
      onMouseDown={(e) => onMouseDown(e, id)}
    >
      <div className="filter drop-shadow-lg mb-1">
        {getIcon()}
      </div>
      <span className="text-xs text-white text-center font-medium drop-shadow-md break-words w-full leading-tight">
        {name}
      </span>
    </div>
  );
};

export default Icon;