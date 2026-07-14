"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Expanded to 6 packages for the carousel
const allPackages = [
  {
    id: 1,
    title: "Mizuho Blossom",
    destination: "Kyoto, Japan",
    duration: "7 Days",
    category: "Luxury",
    rating: 4.9,
    price: "$2,400",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Alps Glacier",
    destination: "Zermatt, Swiss",
    duration: "5 Days",
    category: "Premium",
    rating: 4.8,
    price: "$3,100",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Ubud Sanctuary",
    destination: "Bali, Indonesia",
    duration: "10 Days",
    category: "Trending",
    rating: 4.7,
    price: "$980",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Santorini Azure",
    destination: "Oia, Greece",
    duration: "6 Days",
    category: "Couples",
    rating: 4.9,
    price: "$2,850",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Dubai Exclusive",
    destination: "Dubai, UAE",
    duration: "4 Days",
    category: "Ultra-Luxury",
    rating: 5.0,
    price: "$5,200",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Serengeti Safari",
    destination: "Tanzania",
    duration: "8 Days",
    category: "Adventure",
    rating: 4.8,
    price: "$4,150",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop",
  }
];

export default function PackageDiscovery() {
  const [activeFilter, setActiveFilter] = useState("Trending");
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for prev

  const filters = ["Trending", "Budget", "Destination", "Travel Type"];
  
  // 3 cards per page
  const itemsPerPage = 3;
  const totalPages = Math.ceil(allPackages.length / itemsPerPage);
  
  const visiblePackages = allPackages.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handleNext = () => {
    setDirection(1);
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <section className="relative pt-20 pb-32 bg-[#FAFAFA] overflow-hidden" id="packages">
      
      {/* Immersive Background Auras */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[60rem] h-[60rem] bg-[#D4AF37]/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70rem] h-[70rem] bg-slate-300/20 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-[85rem] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Ultra-Refined Editorial Header */}
        <div className="flex flex-col items-center text-center mb-24 relative">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem] md:text-[18rem] font-serif font-bold text-gray-900/[0.02] leading-none pointer-events-none select-none z-0 tracking-tighter whitespace-nowrap">
            ESCAPES
          </div>

          <div className="relative z-10 flex flex-col items-center w-full">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">Curated Journeys</span>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif text-[#0F172A] tracking-tight leading-[1.05] mb-12">
              The Art of <span className="text-[#D4AF37] italic font-light">Discovery</span>
            </h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl gap-8">
              {/* Minimalist Pill Filters */}
              <div className="flex flex-wrap justify-center gap-2 md:gap-4 p-2 bg-white/50 backdrop-blur-xl rounded-full border border-gray-200/50 shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${
                      activeFilter === filter
                        ? "bg-[#0F172A] text-white shadow-lg scale-105"
                        : "bg-transparent text-gray-400 hover:text-[#0F172A]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3D Flip Carousel Container */}
        <div className="relative min-h-[600px] perspective-[2000px] max-w-6xl mx-auto flex items-center justify-center">
          
          {/* Left Arrow */}
          <button 
            onClick={handlePrev}
            className="absolute left-[-2rem] lg:left-[-4rem] top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#0F172A] hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-white transition-all duration-300 shadow-[0_15px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_15px_30px_rgba(212,175,55,0.25)] group"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          <AnimatePresence mode="wait">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 w-full" key={currentPage}>
              {visiblePackages.map((pkg, idx) => (
                <motion.div 
                  key={`${currentPage}-${pkg.id}`}
                  /* 3D Flip Animation Logic */
                  initial={{ rotateY: direction * 90, opacity: 0, scale: 0.9 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  exit={{ rotateY: direction * -90, opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: idx * 0.1, // Staggered flip effect
                    ease: "easeInOut" 
                  }}
                  className="relative flex flex-col items-center group cursor-pointer transform-gpu"
                >
                  
                  {/* Arch Image Container */}
                  <div className="w-full aspect-[2/3] md:aspect-[3/4] lg:aspect-[2/3] rounded-t-[10rem] rounded-b-[3rem] overflow-hidden relative bg-gray-200 shadow-[0_20px_50px_rgba(0,0,0,0.05)] group-hover:shadow-[0_40px_80px_rgba(212,175,55,0.15)] transition-all duration-700 ease-in-out group-hover:-translate-y-2">
                     <img 
                        src={pkg.image} 
                        alt={pkg.title}
                        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-105" 
                     />
                     
                     {/* Inner Glass Gradient */}
                     <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 opacity-50 group-hover:opacity-30 transition-opacity duration-700" />
                     
                     {/* Floating Top Badge */}
                     <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-lg border border-white/30 px-5 py-2 rounded-full overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent pointer-events-none" />
                        <span className="relative text-[9px] font-bold uppercase tracking-[0.3em] text-white drop-shadow-md whitespace-nowrap">
                          {pkg.category}
                        </span>
                     </div>
                  </div>

                  {/* Overlapping Floating Glass Card */}
                  <div className="relative -mt-24 md:-mt-16 lg:-mt-24 w-[90%] bg-white/80 backdrop-blur-3xl p-6 lg:p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-white transition-all duration-700 ease-in-out group-hover:-translate-y-3 group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] group-hover:bg-white/95">
                    
                    <div className="flex justify-between items-start mb-6 gap-4">
                       <div className="flex flex-col gap-1 flex-1 min-w-0">
                         <h3 className="text-2xl lg:text-3xl font-serif text-[#0F172A] leading-tight group-hover:text-[#D4AF37] transition-colors duration-500 truncate">
                            {pkg.title}
                         </h3>
                         <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 truncate">
                           {pkg.destination}
                         </span>
                       </div>
                       
                       <div className="flex items-center gap-1.5 bg-[#FAFAFA] border border-gray-100 px-2.5 py-1.5 rounded-xl shrink-0">
                         <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                         <span className="text-xs font-bold text-[#0F172A]">{pkg.rating}</span>
                       </div>
                    </div>

                    <div className="w-full h-[1px] bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 my-5" />

                    <div className="flex items-center justify-between">
                       <div className="flex flex-col">
                         <span className="text-[9px] uppercase font-bold text-gray-400 tracking-[0.2em] mb-1">Starts at</span>
                         <span className="text-xl lg:text-2xl font-serif text-[#0F172A]">{pkg.price}</span>
                       </div>
                       
                       <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#0F172A] group-hover:border-[#0F172A] transition-all duration-500 overflow-hidden relative shrink-0">
                          <div className="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0F172A] relative z-10 transition-colors duration-300" />
                       </button>
                    </div>

                  </div>

                </motion.div>
              ))}
            </div>
          </AnimatePresence>
          
          {/* Right Arrow */}
          <button 
            onClick={handleNext}
            className="absolute right-[-2rem] lg:right-[-4rem] top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#0F172A] hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-white transition-all duration-300 shadow-[0_15px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_15px_30px_rgba(212,175,55,0.25)] group"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
