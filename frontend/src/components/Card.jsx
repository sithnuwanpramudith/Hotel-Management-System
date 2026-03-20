import React from 'react';
import { twMerge } from 'tailwind-merge';

const Card = ({ children, className, title, subtitle, footer }) => {
  return (
    <div className={twMerge('bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden card-hover', className)}>
      {(title || subtitle) && (
        <div className="px-6 py-4 border-b border-slate-100">
          {title && <h3 className="text-lg font-semibold text-slate-800">{title}</h3>}
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
      )}
      <div className="px-6 py-4">
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
