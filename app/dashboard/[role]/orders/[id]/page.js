'use client';
import { useEffect,useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import toast from "react-hot-toast";
export default function OrderDetailsPage(){
 const {role,id}=useParams();const [order,setOrder]=useState(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{api(`/orders/${id}`,{auth:true}).then(r=>setOrder(r.data)).catch(e=>toast.error(e.message)).finally(()=>setLoading(false));},[id]);
 return <><p className="font-bold text-pizza-red">ORDER DETAILS</p><h1 className="mt-2 text-3xl font-black">Order information</h1>{loading?<p className="muted mt-8">Loading order…</p>:!order?<p className="muted mt-8">Order not found or access denied.</p>:<div className="card mt-8 max-w-2xl p-7"><div className="flex items-start justify-between gap-3"><h2 className="text-xl font-extrabold">{order.itemId?.itemName||"Pizza order"}</h2><span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold capitalize text-pizza-red">{order.status}</span></div><dl className="mt-6 grid gap-4 sm:grid-cols-2">{[["Delivery date",new Date(order.deliveryDate).toLocaleDateString()],["Delivery address",order.deliveryAddress],["Customer ID",order.customerId],["Vendor ID",order.vendorId],["Request date",new Date(order.createdAt).toLocaleString()],["Message",order.message||"No special instructions"]].map(([k,v])=><div key={k}><dt className="muted text-xs font-bold uppercase">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}</dl></div>}</>;
}
