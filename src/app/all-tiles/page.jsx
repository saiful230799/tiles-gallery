"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch, FiSliders, FiEye } from "react-icons/fi";

export default function AllTilesPage() {
  const [tiles, setTiles] = useState([]);
  const [filteredTiles, setFilteredTiles] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(""); 
  const [sortOrder, setSortOrder] = useState(""); 
  const router = useRouter();

  useEffect(() => {
    fetch("/api/tiles")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTiles(data);
          setFilteredTiles(data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...tiles];

    if (searchQuery) {
      result = result.filter((tile) =>
        tile.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (sortOrder === "lowToHigh") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredTiles(result);
  }, [searchQuery, sortOrder, tiles]);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-bars loading-lg text-primary"></span>
      </div>
    );

  return (
    <div className="container mx-auto py-12 px-6">
 
      <div className="flex flex-col md:flex-row gap-4 mb-12 justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="relative w-full md:w-1/2">
          <FiSearch className="absolute left-4 top-4 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search tiles by name..."
            className="input input-bordered w-full pl-12 focus:border-primary rounded-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="w-full md:w-1/4">
          <select
            className="select select-bordered w-full rounded-xl focus:border-primary"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="">Sort by Price</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredTiles.map((tile) => (
          <div
            key={tile._id}
            className="card bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 rounded-[32px] overflow-hidden"
          >
            <figure className="h-52 overflow-hidden relative p-4 pb-0">
              <img
                src={tile.image}
                alt={tile.title}
                className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform cursor-pointer"
                onClick={() => router.push(`/all-tiles/${tile._id}`)}
              />
              
              <div className="absolute top-8 right-8 bg-white/70 backdrop-blur-md px-4 py-1 rounded-full shadow-sm border border-white/20">
                 <span className="text-primary font-bold text-[10px] uppercase tracking-wider">
                   {tile.category || "Premium"}
                 </span>
              </div>
            </figure>
            
            <div className="card-body p-6 pt-4">
              <h2 className="text-lg font-bold text-gray-800 uppercase truncate">
                {tile.title}
              </h2>
              <p className="text-gray-400 text-xs mt-1">
                {tile.description || "High quality durable tiles"}
              </p>
              
              <div className="mt-6 space-y-4">
                <div className="text-3xl font-black text-primary">
                  ${tile.price}
                </div>
                
                <button
                  onClick={() => router.push(`/all-tiles/${tile._id}`)}
                  className="btn btn-primary btn-md rounded-2xl w-full gap-2 text-white shadow-md border-none"
                >
                  <FiEye size={18} /> View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}