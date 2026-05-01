import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';

export default function HomePage() {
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
            আধুনিক ডিজাইনের সেরা টাইলস সংগ্রহ নিয়ে আপনার ঘরের আভিজাত্য বাড়াতে আমরা আছি আপনার পাশে। স্থায়িত্ব এবং সৌন্দর্যের এক অনন্য সমন্বয়।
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

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Premium Quality", desc: "Best-in-class materials for lasting durability." },
              { title: "Modern Designs", desc: "Curated collection from top architectural trends." },
              { title: "Fast Delivery", desc: "Efficient logistics to keep your project on schedule." }
            ].map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center p-8 bg-white rounded-[32px] shadow-sm hover:shadow-md transition-shadow border border-gray-100">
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