"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlusCircle, FiImage, FiTag, FiDollarSign, FiCheckCircle, FiAlertCircle, FiLayers, FiFileText } from "react-icons/fi";

export default function AddTilesPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const tileData = {
      title: formData.get("title"),
      category: formData.get("category"),
      description: formData.get("description"),
      price: parseFloat(formData.get("price")),
      image: formData.get("image"),
      userEmail: session?.user?.email,
      userName: session?.user?.name,
      createdAt: new Date(),
    };

    try {
      const response = await fetch("/api/tiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tileData),
      });

      if (response.ok) {
        toast.success("Tile added successfully!");
        e.target.reset();
        setTimeout(() => router.push("/all-tiles"), 2000);
      } else {
        toast.error("Failed to add tile");
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="hero min-h-[80vh] bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <FiAlertCircle size={60} className="text-warning mx-auto mb-6" />
            <h1 className="text-3xl font-bold">Access Denied</h1>
            <p className="py-6 text-gray-600">নতুন টাইলস যোগ করতে হলে আপনাকে অবশ্যই লগইন করতে হবে।</p>
            <button onClick={() => router.push("/login")} className="btn btn-primary rounded-xl px-10">Login Now</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hero min-h-screen bg-base-200 py-10">
      <ToastContainer theme="colored" position="top-right" />
      
      <div className="hero-content flex-col lg:flex-row-reverse gap-10 max-w-5xl">
        
        <div className="text-center lg:text-left hidden lg:block max-w-sm">
          <h1 className="text-4xl font-black text-gray-800 leading-tight">
            Add New <span className="text-primary">Masterpiece</span> to Gallery
          </h1>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
              <FiCheckCircle className="text-success" /> High Quality Images
            </div>
            <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
              <FiCheckCircle className="text-success" /> Accurate Pricing
            </div>
          </div>
        </div>

       
        <div className="card shrink-0 w-full max-w-lg shadow-2xl bg-base-100 rounded-[32px] border border-white">
          <form onSubmit={handleSubmit} className="card-body p-8 lg:p-10">
            <div className="mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <FiPlusCircle className="text-primary" /> New Tile Info
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="form-control">
                <label className="label font-bold text-xs uppercase tracking-widest text-gray-400">Tile Title</label>
                <div className="relative">
                  <FiTag className="absolute left-4 top-4 text-gray-400" />
                  <input name="title" type="text" placeholder="Type Title" className="input input-bordered w-full pl-11 rounded-xl bg-gray-50 focus:bg-white transition-all" required />
                </div>
              </div>

            
              <div className="form-control">
                <label className="label font-bold text-xs uppercase tracking-widest text-gray-400">Category</label>
                <div className="relative">
                  <FiLayers className="absolute left-4 top-4 text-gray-400" />
                  <select name="category" className="select select-bordered w-full pl-11 rounded-xl bg-gray-50 focus:bg-white transition-all" required defaultValue="">
                    <option value="" disabled>Select</option>
                    <option value="Marble">Marble</option>
                    <option value="Ceramic">Ceramic</option>
                    <option value="Kitchen">Kitchen</option>
                    <option value="Bathroom">Bathroom</option>
                  </select>
                </div>
              </div>
            </div>

            
            <div className="form-control mt-4">
              <label className="label font-bold text-xs uppercase tracking-widest text-gray-400 text-left">Description</label>
              <div className="relative">
                <FiFileText className="absolute left-4 top-4 text-gray-400" />
                <textarea name="description" placeholder="Write details here..." className="textarea textarea-bordered w-full pl-11 h-24 rounded-xl bg-gray-50 focus:bg-white transition-all" required></textarea>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              
              <div className="form-control">
                <label className="label font-bold text-xs uppercase tracking-widest text-gray-400">Price ($)</label>
                <div className="relative">
                  <FiDollarSign className="absolute left-4 top-4 text-gray-400" />
                  <input name="price" type="number" placeholder="0.00" className="input input-bordered w-full pl-11 rounded-xl bg-gray-50 focus:bg-white transition-all" required />
                </div>
              </div>

              <div className="form-control">
                <label className="label font-bold text-xs uppercase tracking-widest text-gray-400">Image URL</label>
                <div className="relative">
                  <FiImage className="absolute left-4 top-4 text-gray-400" />
                  <input name="image" type="text" placeholder="https://..." className="input input-bordered w-full pl-11 rounded-xl bg-gray-50 focus:bg-white transition-all" required />
                </div>
              </div>
            </div>

            <div className="form-control mt-8">
              <button type="submit" disabled={loading} className="btn btn-primary w-full rounded-xl text-white text-xl font-bold h-14 shadow-lg shadow-primary/30">
                {loading ? <span className="loading loading-spinner"></span> : <><FiCheckCircle /> Upload</>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}