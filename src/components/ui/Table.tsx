import { cn } from "@/lib/utils";
import React from "react";

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

interface TableHeadProps {
  columns: string[];
}

interface TableBodyProps {
  children: React.ReactNode;
}

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
}

export function Table({ children, className }: TableProps) {
  return (
    <div className={cn("w-full overflow-x-auto rounded-xl border border-slate-800", className)}>
      <table className="min-w-full text-sm">{children}</table>
    </div>
  );
}

export function TableHead({ columns }: TableHeadProps) {
  return (
    <thead>
      <tr className="border-b border-slate-800 bg-slate-900/80">
        {columns.map((col) => (
          <th
            key={col}
            className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            {col}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TableBody({ children }: TableBodyProps) {
  return (
    <tbody className="divide-y divide-slate-800 bg-slate-900/40">
      {children}
    </tbody>
  );
}

export function TableRow({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <tr
      className={cn(
        "transition-colors duration-100",
        onClick && "cursor-pointer hover:bg-slate-800/60",
        className
      )}
      onClick={onClick}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className, colSpan }: TableCellProps) {
  return (
    <td
      className={cn("whitespace-nowrap px-4 py-3 text-slate-300", className)}
      colSpan={colSpan}
    >
      {children}
    </td>
  );
}
