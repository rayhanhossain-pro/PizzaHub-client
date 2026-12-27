'use client';
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock3, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { MenuCard } from "@/components/menu-card";
import { SiteShell } from "@/components/site-shell";

const categories = ["Classic Pizzas","Vegetarian Pizzas","Meat Lovers","Specialty / Gourmet Pizzas","Sides & Appetizers","Beverages & Desserts"];
export default function HomePage() {
 const [items,setItems]=useState([]); const [loading,setLoading]=useState(true);
 useEffect(()=>{api("/menu/featured").then(r=>setItems(r.data||[])).catch(()=>setItems([])).finally(()=>setLoading(false));},[]);
 return <SiteShell>
  <section className="container-page grid items-center gap-10 py-16 md:grid-cols-[1.02fr_.98fr] md:py-24">
   <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
    <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-pizza-red"><Sparkles size={15}/> Freshly discovered. Locally loved.</span>
    <h1 className="mt-6 text-5xl font-black leading-[1.04] tracking-[-2.5px] sm:text-6xl">Your next favourite pizza is <span className="text-pizza-red">closer</span> than you think.</h1>
    <p className="muted mt-6 max-w-xl text-lg leading-8">Discover neighbourhood pizza makers, explore delicious menus, and get your favourite slice delivered fresh.</p>
    <div className="mt-8 flex flex-wrap gap-3"><Link href="/menu" className="btn-primary">Explore Pizza Menu <ArrowRight size={18}/></Link><Link href="/signup" className="btn-secondary">Join PizzaHub</Link></div>
    <div className="mt-9 flex flex-wrap gap-6 text-sm font-semibold text-stone-600"><span className="flex items-center gap-2"><ShieldCheck className="text-green-600" size={18}/> Verified menu listings</span><span className="flex items-center gap-2"><Clock3 className="text-pizza-orange" size={18}/> Easy order tracking</span></div>
   </motion.div>
   <div className="relative"><div className="absolute -inset-5 rounded-[42px] bg-orange-100/70 blur-2xl"/><img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1100&q=85" alt="Freshly baked pizza" className="relative h-[360px] w-full rounded-[34px] object-cover shadow-soft md:h-[490px]"/><div className="absolute bottom-6 left-6 rounded-2xl bg-white p-4 shadow-soft"><p className="text-xs font-bold uppercase tracking-wider text-pizza-red">Made for pizza lovers</p><p className="mt-1 font-extrabold">One platform. Local flavour.</p></div></div>
  </section>
  <section className="bg-white py-16"><div className="container-page"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="font-bold text-pizza-red">THE GOOD STUFF</p><h2 className="section-title mt-2">Featured favourites</h2><p className="muted mt-3">Fresh picks from approved local menus.</p></div><Link href="/menu" className="font-bold text-pizza-red">See full menu →</Link></div>
  {loading ? <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[1,2,3].map(x=><div key={x} className="h-80 animate-pulse rounded-3xl bg-orange-50"/>)}</div> : items.length ? <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.slice(0,6).map(item=><MenuCard key={item._id} item={item}/>)}</div> : <div className="card mt-8 p-10 text-center"><p className="text-3xl">🍕</p><h3 className="mt-3 font-bold">Fresh menus are on the way</h3><p className="muted mt-2">Check back soon for featured pizzas from local vendors.</p></div>}</div></section>
  <section className="container-page py-16"><p className="font-bold text-pizza-red">FIND YOUR CRAVING</p><h2 className="section-title mt-2">A slice for every mood.</h2><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((cat,i)=><Link href={`/menu?category=${encodeURIComponent(cat)}`} key={cat} className="card flex items-center justify-between p-5 transition hover:border-orange-300 hover:bg-orange-50"><span className="flex items-center gap-3"><span className="text-2xl">{["🍕","🥦","🥓","🧀","🍟","🥤"][i]}</span><b>{cat}</b></span><ArrowRight size={18} className="text-pizza-red"/></Link>)}</div></section>
  <section className="bg-[#2b211c] py-16 text-white"><div className="container-page grid gap-10 md:grid-cols-2"><div><p className="font-bold text-orange-300">WHY PIZZAHUB?</p><h2 className="section-title mt-3">Local flavour, without the guesswork.</h2><p className="mt-5 leading-8 text-white/65">Explore approved menus from independent vendors, compare your options, and follow your order from request to delivery.</p></div><div className="grid gap-4 sm:grid-cols-2">{[["01","Discover local shops","Find pizza makers around your area."],["02","Choose with confidence","Browse approved and available menu items."],["03","Order with ease","Send delivery details and track status."],["04","Support local makers","Help neighbourhood vendors grow."]].map(x=><div key={x[0]} className="rounded-2xl border border-white/10 p-5"><span className="text-sm font-black text-orange-300">{x[0]}</span><h3 className="mt-3 font-bold">{x[1]}</h3><p className="mt-2 text-sm leading-6 text-white/55">{x[2]}</p></div>)}</div></div></section>
  <section className="container-page py-16"><div className="rounded-[30px] bg-orange-100 p-8 text-center md:p-14"><MapPin className="mx-auto text-pizza-red" size={30}/><h2 className="section-title mt-4">Ready to meet your new favourite?</h2><p className="muted mx-auto mt-3 max-w-xl">Browse the menu and discover something delicious from a local pizza shop.</p><Link href="/menu" className="btn-primary mt-7">Browse all pizzas <ArrowRight size={17}/></Link></div></section>
 </SiteShell>;
}
