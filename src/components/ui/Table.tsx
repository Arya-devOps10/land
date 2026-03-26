import React from 'react';

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

export default function Table({ children, className = '' }: TableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className={`w-full text-left border-collapse ${className}`}>
        {children}
      </table>
    </div>
  );
}

// 1. Table Header Container
Table.Header = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <thead>
    <tr className={`bg-slate-50/80 border-b border-slate-200 ${className}`}>
      {children}
    </tr>
  </thead>
);

// 2. Individual Header Cell
Table.Column = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <th className={`px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider ${className}`}>
    {children}
  </th>
);

// 3. Table Body Container
Table.Body = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <tbody className={`divide-y divide-slate-100 ${className}`}>
    {children}
  </tbody>
);

// 4. Individual Row
Table.Row = ({ children, className = '', onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => (
  <tr 
    onClick={onClick}
    className={`
      transition-colors duration-150 
      ${onClick ? 'cursor-pointer hover:bg-blue-50/40' : 'hover:bg-slate-50/50'} 
      ${className}
    `}
  >
    {children}
  </tr>
);

// 5. Individual Data Cell
Table.Cell = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <td className={`px-6 py-4 text-sm text-slate-600 whitespace-nowrap ${className}`}>
    {children}
  </td>
);