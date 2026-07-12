import { Search, SlidersHorizontal, Download, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

export function DataToolbar({
  placeholder = "Search…",
  right,
  onSearch,
}: {
  placeholder?: string;
  right?: ReactNode;
  onSearch?: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-0 flex-1 md:max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={placeholder}
          onChange={(e) => onSearch?.(e.target.value)}
          className="h-9 pl-9"
        />
      </div>
      <Button variant="outline" size="sm" className="h-9"><SlidersHorizontal className="mr-1.5 h-4 w-4" />Filters</Button>
      <Button variant="outline" size="sm" className="h-9"><Upload className="mr-1.5 h-4 w-4" />Import</Button>
      <Button variant="outline" size="sm" className="h-9"><Download className="mr-1.5 h-4 w-4" />Export</Button>
      {right}
    </div>
  );
}