import { cn } from "@/lib/utils"

interface TerminalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
}

export function TerminalCard({ title, children, className, ...props }: TerminalCardProps) {
  return (
    <div
      className={cn(
        "border border-green-400 bg-gray-900 text-gray-200 font-mono rounded-lg overflow-hidden shadow-lg",
        className
      )}
      {...props}
    >
      <div className="bg-green-700 text-white px-4 py-2 flex items-center justify-between">
        <span className="text-sm font-bold">{title}</span>
        <div className="flex space-x-1">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  )
}
