import { PromptCard } from "@/components/prompts/prompt-card";
import { Filter, Search as SearchIcon, SlidersHorizontal } from "lucide-react";

export default function ExplorePage() {
  // Mock data for initial UI
  const mockPrompts = [
    { id: "1", title: "Cyberpunk Cityscape Generator", content: "A neon-lit futuristic Tokyo alleyway, rain slicked streets, cinematic lighting, 8k resolution, photorealistic, cyberpunk aesthetics", category: "Image", username: "neon_weaver", likes: 842, createdAt: "2024-03-14" },
    { id: "2", title: "Professional SaaS Copywriting", content: "Act as a world-class copywriter. Write a landing page for an AI productivity tool that targets busy developers. Use a bold, Minimalist tone.", category: "Article", username: "copy_commander", likes: 1205, createdAt: "2024-03-13" },
    { id: "3", title: "Python Data Visualization Pro", content: "Create a Python script using Matplotlib and Pandas to visualize global temperature trends from a CSV file. Include interactive tooltips.", category: "Code", username: "py_wizard", likes: 563, createdAt: "2024-03-12" },
    { id: "4", title: "Ethereal Portrait Light", content: "Ethereal portrait of a woman with bioluminescent skin, underwater setting, golden hour rays piercing through water, soft bokeh, intricate details", category: "Image", username: "art_vortex", likes: 2310, createdAt: "2024-03-11" },
  ];

  const categories = ["All", "Image", "Article", "Code", "Music", "Video"];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      <header className="flex flex-col gap-8 mb-16">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight outfit">Explore Prompts</h1>
          <p className="text-muted-foreground">Discover the most creative prompts from a global community of AI engineers.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full">
             <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
             <input 
               type="text" 
               placeholder="Search by title, keyword, or user..." 
               className="w-full bg-accent/30 border border-border/40 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
             />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
             <button className="flex items-center gap-2 px-5 py-3 bg-accent/50 rounded-2xl border border-border/40 hover:bg-accent transition-colors text-sm font-semibold">
               <Filter className="w-4 h-4" />
               <span>Category</span>
             </button>
             <button className="flex items-center gap-2 px-5 py-3 bg-accent/50 rounded-2xl border border-border/40 hover:bg-accent transition-colors text-sm font-semibold">
               <SlidersHorizontal className="w-4 h-4" />
               <span>Sort</span>
             </button>
          </div>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button 
              key={cat} 
              className={cat === "All" 
                ? "px-5 py-2 bg-primary text-primary-foreground rounded-full text-xs font-bold transition-all shadow-lg shadow-primary/20" 
                : "px-5 py-2 bg-accent/50 hover:bg-accent rounded-full text-xs font-bold transition-all border border-border/40"
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {mockPrompts.map((prompt) => (
          <PromptCard key={prompt.id} prompt={prompt} />
        ))}
      </div>
      
      {/* Pagination Placeholder */}
      <div className="mt-20 flex justify-center items-center gap-2">
        <button className="w-10 h-10 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-accent transition-colors disabled:opacity-30" disabled>&lt;</button>
        <button className="w-10 h-10 rounded-xl bg-primary text-primary-foreground font-bold flex items-center justify-center shadow-lg shadow-primary/20">1</button>
        <button className="w-10 h-10 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-accent transition-colors">2</button>
        <button className="w-10 h-10 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-accent transition-colors">3</button>
        <button className="w-10 h-10 rounded-xl bg-accent/50 flex items-center justify-center hover:bg-accent transition-colors">&gt;</button>
      </div>
    </div>
  );
}
