import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Zap, Image as ImageIcon, MessageSquare, Terminal } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 py-20 md:py-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-3 h-3" />
          <span>The Future of Prompt Engineering</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent max-w-4xl">
          Craft, Collaborate, and Scale Your AI Prompts
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          The all-in-one social platform for AI engineers to discover premium prompts, 
          manage their collection, and power their generative workflows.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/explore">
            <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2 group">
              Start Exploring
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href="/login">
            <button className="px-8 py-4 rounded-full font-bold border border-border hover:bg-accent transition-colors">
              Join the Community
            </button>
          </Link>
        </div>
        
        {/* Floating Stats / Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 w-full">
           {[
             { label: "Active Prompts", value: "12K+", icon: Zap },
             { label: "Image Models", value: "50+", icon: ImageIcon },
             { label: "Text Agents", value: "200+", icon: MessageSquare },
             { label: "Code Snippets", value: "5K+", icon: Terminal },
           ].map((stat, i) => (
             <div key={i} className="flex flex-col items-center p-6 rounded-2xl glass border-white/5 hover:border-primary/20 transition-colors">
               <stat.icon className="w-6 h-6 text-primary mb-3" />
               <span className="text-2xl font-bold">{stat.value}</span>
               <span className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</span>
             </div>
           ))}
        </div>
      </section>

      {/* Categories / Grid Preview will go here */}
    </div>
  );
}
