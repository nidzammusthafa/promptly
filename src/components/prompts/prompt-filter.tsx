"use client";

import { Search, X } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface PromptFilterProps {
  categories: Category[];
}

export function PromptFilter({ categories }: PromptFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [search, setSearch] = useState(searchParams.get("q") || "");

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams.toString());
      Object.entries(params).forEach(([name, value]) => {
        if (value === null || value === "" || value === "all") {
          newParams.delete(name);
        } else {
          newParams.set(name, value);
        }
      });
      return newParams.toString();
    },
    [searchParams]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`${pathname}?${createQueryString({ q: search })}`);
  };

  const handleCategoryChange = (value: string) => {
    router.push(`${pathname}?${createQueryString({ category: value })}`);
  };

  const clearFilters = () => {
    setSearch("");
    router.push(pathname);
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-4 mb-12 items-center">
      <form onSubmit={handleSearch} className="relative flex-1 group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <Input
          placeholder="Search prompts by title or content..."
          className="pl-12 h-14 rounded-2xl glass border-white/5 focus-visible:ring-primary/20 transition-all text-base"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      <div className="flex gap-2 w-full md:w-auto">
        <Select
          defaultValue={searchParams.get("category") || "all"}
          onValueChange={handleCategoryChange}
        >
          <SelectTrigger className="h-14 w-full md:w-[200px] rounded-2xl glass border-white/5 focus-visible:ring-primary/20">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent className="glass border-white/10 rounded-xl">
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.slug}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(searchParams.toString() !== "") && (
          <Button
            variant="ghost"
            onClick={clearFilters}
            className="h-14 px-6 rounded-2xl hover:bg-white/5 text-muted-foreground"
          >
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
