'use client';
import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { api } from "@/lib/api";
import { MenuCard } from "@/components/menu-card";
import { SiteShell } from "@/components/site-shell";
export default function MenuPage() {
 const [items,setItems]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState(""); const [search,setSearch]=useState(""); const [category,setCategory]=useState(""); const [location,setLocation]=useState(""); const [sort,setSort]=useState("");
 async function load() { setLoading(true);setError("");try { const q=new URLSearchParams(); if(search)q.set("search",search);if(category)q.set("category",category);if(location)q.set("location",location);if(sort)q.set("sort",sort);q.set("limit","60");const r=await api(`/menu?${q}`);setItems(r.data||[]);}catch(e){setError(e.message);}finally{setLoading(false);} }
 useEffect(()=>{const initial=new URLSearchParams(window.location.search).get("category");if(initial)setCategory(initial);},[]);
 useEffect(()=>{load();},[category,sort]);
 return <SiteShell><main className="container-page py-14"><p className="font-bold text-pizza-red">THE PIZZAHUB MENU</p><h1 className="section-title mt-2">Find your perfect slice.</h1><p className="muted mt-3">Browse approved, available items from local pizza vendors.</p>
 <div className="card mt-8 grid gap-3 p-4 md:grid-cols-[1.5fr_1fr_1fr_auto]"><label className="relative"><Search className="absolute left-3 top-3.5 text-stone-400" size={18}/><input className="field pl-10" placeholder="Search pizza name…" value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==="Enter"&&load()}/></label><select className="field" value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{["Classic Pizzas","Vegetarian Pizzas","Meat Lovers","Specialty / Gourmet Pizzas","Sides & Appetizers","Beverages & Desserts"].map(c=><option key={c}>{c}</option>)}</select><input className="field" placeholder="Filter by location" value={location} onChange={e=>setLocation(e.target.value)} onKeyDown={e=>e.key==="Enter"&&load()}/><select className="field" value={sort} onChange={e=>setSort(e.target.value)}><option value="">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select><button className="btn-primary md:col-span-4" onClick={load}><SlidersHorizontal size={17}/> Apply filters</button></div>
 {error&&<div className="mt-8 rounded-xl bg-red-50 p-4 text-red-700">{error} <button className="ml-3 font-bold underline" onClick={load}>Try again</button></div>}
 {loading?<div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[1,2,3,4,5,6].map(n=><div key={n} className="h-80 animate-pulse rounded-3xl bg-orange-50"/>)}</div>:items.length?<div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map(item=><MenuCard key={item._id} item={item}/>)}</div>:<div className="card mt-9 p-12 text-center"><div className="text-4xl">🍕</div><h2 className="mt-4 text-xl font-bold">No pizzas found</h2><p className="muted mt-2">Try another search or clear your filters.</p><button className="btn-secondary mt-5" onClick={()=>{setSearch("");setCategory("");setLocation("");setSort("");}}>Clear filters</button></div>}
 </main></SiteShell>;
}
