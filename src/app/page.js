"use client";
import { useEffect, useState } from "react";
import Link from 'next/link';
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiArrowRight, FiCheckCircle, FiEye, FiZap, FiStar, FiShoppingBag } from 'react-icons/fi';

export default function HomePage() {
  const [featuredTiles, setFeaturedTiles] = useState([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/tiles")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFeaturedTiles(data.slice(0, 4));
        }
      });
  }, []);

  return (
    <div className="min-h-screen bg-white">

      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Modern Interior Tiles"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/30 text-white text-xs font-bold rounded-full uppercase tracking-widest mb-6 animate-fade-in">
            Premium Architectural Surfaces
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            DESIGN YOUR <span className="text-primary">DREAM</span> SPACE
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Upgrade your home’s elegance with our premium tiles. The perfect fusion of strength and aesthetics.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link 
              href="/all-tiles" 
              className="btn btn-primary btn-lg rounded-2xl px-10 text-white border-none shadow-xl shadow-primary/40 hover:scale-105 transition-transform group"
            >
              Explore Collection <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/add-tiles" 
              className="btn btn-outline btn-lg rounded-2xl px-10 text-white border-white/50 hover:bg-white hover:text-black transition-all"
            >
              Add New Tile
            </Link>
          </div>
        </div>
      </section>
      <div className="bg-primary py-5 overflow-hidden whitespace-nowrap border-y border-primary/20">
        <div className="animate-marquee inline-block">
          <span className="flex items-center gap-10 text-white font-bold uppercase tracking-widest text-sm">
            <span className="flex items-center gap-2"><FiZap className="text-yellow-400" /> New Arrivals: Premium Wood Tiles</span>
            <span className="flex items-center gap-2"><FiStar className="text-yellow-400" /> Weekly Feature: Modern Geometric Patterns</span>
            <span className="flex items-center gap-2"><FiShoppingBag className="text-yellow-400" /> Join the Community for Exclusive Designs!</span>
            <span className="flex items-center gap-2"><FiZap className="text-yellow-400" /> New Arrivals: Premium Wood Tiles</span>
            <span className="flex items-center gap-2"><FiStar className="text-yellow-400" /> Weekly Feature: Modern Geometric Patterns</span>
            <span className="flex items-center gap-2"><FiShoppingBag className="text-yellow-400" /> Join the Community for Exclusive Designs!</span>
          </span>
        </div>
      </div>
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-black text-gray-900 tracking-tight uppercase">Featured <span className="text-primary">Tiles</span></h2>
              <p className="text-gray-500 mt-2">Discover our top-rated collections curated just for you</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTiles.map((tile) => (
              <div 
                key={tile._id} 
                onClick={() => router.push(`/all-tiles/${tile._id}`)}
                className="group bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image 
                    src={tile.image} 
                    alt={tile.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="badge badge-primary font-bold p-3 border-none shadow-lg">NEW</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-800 truncate uppercase tracking-tight">{tile.title}</h3>
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-2xl font-black text-primary">${tile.price}</span>
                    <button className="btn btn-primary btn-sm rounded-xl px-4 text-white shadow-md shadow-primary/20">
                      <FiEye size={18} /> Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
             <Link href="/all-tiles" className="btn btn-primary btn-wide rounded-2xl text-white font-bold h-16 shadow-2xl shadow-primary/40">
               VIEW ALL COLLECTIONS
             </Link>
          </div>
        </div>
      </section>

      {/* 4. Feature Highlights */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Premium Quality", desc: "Best-in-class materials for lasting durability." },
              { title: "Modern Designs", desc: "Curated collection from top architectural trends." },
              { title: "Fast Delivery", desc: "Efficient logistics to keep your project on schedule." }
            ].map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-[32px] shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <FiCheckCircle size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}