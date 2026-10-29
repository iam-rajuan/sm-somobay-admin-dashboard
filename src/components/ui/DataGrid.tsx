'use client';

import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  Filter,
  ArrowUpDown,
  FileSpreadsheet,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

interface DataGridProps<T> {
  data: T[];
  columns: Column<T>[];
  searchPlaceholder?: string;
  title?: string;
  actionButton?: React.ReactNode;
  footer?: React.ReactNode;
  exportFilename?: string;
  showSearch?: boolean;
  showExport?: boolean;
  hideHeader?: boolean;
}

export function DataGrid<T extends { id?: string | number }>({
  data,
  columns,
  searchPlaceholder = 'Search records...',
  title,
  actionButton,
  footer,
  exportFilename,
  showSearch = true,
  showExport = true,
  hideHeader = false,
}: DataGridProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Filter based on search term
  const filteredData = data.filter((item) =>
    !searchTerm.trim()
      ? true
      : Object.values(item as Record<string, unknown>).some((val) =>
          String(val).toLowerCase().includes(searchTerm.toLowerCase().trim())
        )
  );

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  // Real CSV export
  const handleExportCsv = () => {
    if (!data.length) return;
    const headers = columns.map((c) => `"${c.header.replace(/"/g, '""')}"`).join(',');
    const rows = filteredData.map((row) =>
      columns
        .map((c) => {
          const val = (row as Record<string, unknown>)[c.key as string];
          return `"${String(val ?? '').replace(/"/g, '""')}"`;
        })
        .join(',')
    );
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `${exportFilename || (title ? title.replace(/\s+/g, '_') : 'export')}_${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const shouldRenderHeader = !hideHeader && (title || showSearch || showExport || actionButton);

  return (
    <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden transition-colors">
      {/* Table Header Controls */}
      {shouldRenderHeader && (
        <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-slate-50/60 dark:bg-slate-900/40">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            {title && (
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-3.5 bg-emerald-700 dark:bg-emerald-500 rounded-full inline-block" />
                <span>{title}</span>
              </h3>
            )}

            {showSearch && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded pl-8 pr-7 py-1 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 w-full sm:w-60 transition-all"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setCurrentPage(1);
                    }}
                    className="absolute right-2 top-1.5 text-slate-400 hover:text-slate-600 text-xs"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {showExport && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleExportCsv}
                className="gap-1 text-slate-700 dark:text-slate-300 text-xs h-7.5 px-2.5"
                title="Download CSV Spreadsheet"
              >
                <Download className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                <span>Export CSV</span>
              </Button>
            )}

            {actionButton}
          </div>
        </div>
      )}

      {/* Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-slate-700 dark:text-slate-300 border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/90 text-slate-600 dark:text-slate-400 font-bold text-[11px] tracking-wider border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
            <tr>
              {columns.map((col, idx) => {
                const alignClass =
                  col.align === 'right'
                    ? 'text-right justify-end'
                    : col.align === 'center'
                    ? 'text-center justify-center'
                    : 'text-left justify-start';
                return (
                  <th
                    key={idx}
                    className={cn(
                      'px-3.5 py-2.5 whitespace-nowrap font-semibold select-none',
                      col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left',
                      col.className
                    )}
                  >
                    <div className={cn('inline-flex items-center gap-1.5', alignClass)}>
                      <span>{col.header}</span>
                      {col.sortable && <ArrowUpDown className="w-3 h-3 text-slate-400 cursor-pointer" />}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-sans">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIdx) => (
                <tr
                  key={row.id ?? rowIdx}
                  className="even:bg-slate-50/50 dark:even:bg-slate-800/20 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-colors duration-100 h-10 sm:h-11"
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={colIdx}
                      className={cn(
                        'px-3.5 py-2 align-middle text-slate-800 dark:text-slate-200',
                        col.align === 'right'
                          ? 'text-right font-mono tabular-nums'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left',
                        col.className
                      )}
                    >
                      {col.render
                        ? col.render(row)
                        : String((row as Record<string, unknown>)[col.key as string] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-400 space-y-2">
                  <FileSpreadsheet className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto stroke-1" />
                  <p className="text-xs font-medium">কোনো তথ্য পাওয়া যায়নি (No matching records found)</p>
                </td>
              </tr>
            )}
          </tbody>
          {footer && <tfoot>{footer}</tfoot>}
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-4 py-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/60">
        <div>
          দেখানো হচ্ছে <span className="font-semibold text-slate-800 dark:text-slate-200">{paginatedData.length ? startIndex + 1 : 0}</span> হতে{' '}
          <span className="font-semibold text-slate-800 dark:text-slate-200">{Math.min(startIndex + pageSize, filteredData.length)}</span> (সর্বমোট{' '}
          <span className="font-semibold text-slate-800 dark:text-slate-200">{filteredData.length}</span> টি রেকর্ড)
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-slate-200/90 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300"
            title="আগের পৃষ্ঠা"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-semibold text-xs shadow-2xs">
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-slate-200/90 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300"
            title="পরের পৃষ্ঠা"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
