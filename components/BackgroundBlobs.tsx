
import React from 'react';

interface BackgroundBlobsProps {
  color: string;
}

const BackgroundBlobs: React.FC<BackgroundBlobsProps> = ({ color }) => {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10 opacity-40">
      <div 
        className="absolute top-0 -left-4 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
        style={{ backgroundColor: color }}
      ></div>
      <div 
        className="absolute top-0 -right-4 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"
        style={{ backgroundColor: color }}
      ></div>
      <div 
        className="absolute -bottom-8 left-20 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"
        style={{ backgroundColor: color }}
      ></div>
    </div>
  );
};

export default BackgroundBlobs;
