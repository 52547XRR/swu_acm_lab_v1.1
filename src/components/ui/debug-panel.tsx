"use client";
import { useEffect, useState } from "react";

export const DebugPanel = () => {
  const [cssVars, setCssVars] = useState<Record<string, string>>({});
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateCssVars = () => {
      const root = document.documentElement;
      const computedStyle = getComputedStyle(root);
      
      const vars = {
        '--gradient-background-start': computedStyle.getPropertyValue('--gradient-background-start'),
        '--gradient-background-end': computedStyle.getPropertyValue('--gradient-background-end'),
        '--first-color': computedStyle.getPropertyValue('--first-color'),
        '--second-color': computedStyle.getPropertyValue('--second-color'),
        '--third-color': computedStyle.getPropertyValue('--third-color'),
        '--fourth-color': computedStyle.getPropertyValue('--fourth-color'),
        '--fifth-color': computedStyle.getPropertyValue('--fifth-color'),
        '--pointer-color': computedStyle.getPropertyValue('--pointer-color'),
        '--size': computedStyle.getPropertyValue('--size'),
        '--blending-value': computedStyle.getPropertyValue('--blending-value'),
      };
      
      setCssVars(vars);
    };

    updateCssVars();
    const interval = setInterval(updateCssVars, 1000);
    
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed top-4 right-4 z-50 bg-black/80 text-white px-3 py-2 rounded-md text-sm hover:bg-black/90 transition-colors"
      >
        Debug CSS
      </button>
    );
  }

  return (
    <div className="fixed top-4 right-4 z-50 bg-black/90 text-white p-4 rounded-md text-sm max-w-xs shadow-lg border border-gray-700">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold">CSS Variables Debug</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ×
        </button>
      </div>
      <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
        {Object.entries(cssVars).map(([key, value]) => (
          <div key={key} className="break-all">
            <span className="text-blue-400">{key}:</span>
            <span className="ml-2 text-green-400">{value || 'undefined'}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-600">
        <div className="text-xs text-gray-400">
          Environment: {process.env.NODE_ENV}
        </div>
        <div className="text-xs text-gray-400">
          Port: {typeof window !== 'undefined' ? window.location.port : 'unknown'}
        </div>
      </div>
    </div>
  );
}; 