import React, { useState, useEffect, useRef } from 'react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { cn } from '../lib/utils';

interface EditableTextProps {
  value: string;
  onSave: (newValue: string) => void;
  className?: string;
  isTextArea?: boolean;
  placeholder?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({ 
  value = "", 
  onSave, 
  className, 
  isTextArea = false,
  placeholder = "입력하세요..."
}) => {
  const { isEditMode } = usePortfolioStore();
  const [localValue, setLocalValue] = useState(value);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setLocalValue(val);
  };

  const handleBlur = () => {
    onSave(localValue);
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = (textareaRef.current.scrollHeight) + 'px';
    }
  }, [localValue, isEditMode]);

  if (!isEditMode) {
    return (
      <div className={cn("whitespace-pre-wrap min-h-[1em]", className)}>
        {value || <span className="opacity-0">.</span>}
      </div>
    );
  }

  return (
    <div className="relative group/editable w-full">
      <textarea
        ref={textareaRef}
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        className={cn(
          "w-full bg-indigo-50/30 border-b border-indigo-200/50 outline-none resize-none overflow-hidden focus:bg-white/80 focus:border-indigo-500 transition-all rounded-sm px-1 py-0.5",
          "text-inherit font-inherit leading-inherit tracking-inherit",
          className
        )}
        rows={1}
        placeholder={placeholder}
      />
      {localValue === "" && (
        <span className="absolute left-1 top-0.5 text-indigo-300 pointer-events-none text-xs italic">
          {placeholder}
        </span>
      )}
    </div>
  );
};
