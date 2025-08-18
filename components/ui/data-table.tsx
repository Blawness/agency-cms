import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

export interface DataTableColumn<T> {
  key: string
  header: string
  render?: (value: unknown, item: T) => React.ReactNode
  className?: string
}

export interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  onRowClick?: (item: T) => void
  loading?: boolean
  emptyMessage?: string
  className?: string
}

export function DataTable<T>({
  data,
  columns,
  onRowClick,
  loading = false,
  emptyMessage = "No data available",
  className,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <p className="mt-2 text-sm text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8">
        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className={cn("rounded-md border", className)}>
      {/* Header */}
      <div className="bg-muted/50 px-6 py-3 border-b">
        <div className="grid grid-cols-12 gap-4">
          {columns.map((column) => (
            <div
              key={column.key}
              className={cn(
                "text-sm font-medium text-muted-foreground",
                column.className
              )}
            >
              {column.header}
            </div>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div className="divide-y">
        {data.map((item, index) => (
          <div
            key={index}
            className={cn(
              "px-6 py-4 transition-colors hover:bg-muted/50",
              onRowClick && "cursor-pointer",
              index % 2 === 0 ? "bg-background" : "bg-muted/25"
            )}
            onClick={() => onRowClick?.(item)}
          >
            <div className="grid grid-cols-12 gap-4">
              {columns.map((column) => (
                <div
                  key={column.key}
                  className={cn(
                    "text-sm",
                    column.className
                  )}
                >
                  {column.render ? (
                    column.render((item as Record<string, unknown>)[column.key], item)
                  ) : (
                    <span>{(item as Record<string, unknown>)[column.key]}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
