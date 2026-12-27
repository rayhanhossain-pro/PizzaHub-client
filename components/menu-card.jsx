import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
export function MenuCard({ item }) {
 const image = item.images?.[0];
 return <article className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
  <div className="h-52 bg-orange-50">{image ? <img src={image} alt={item.itemName} className="h-full w-full object-cover"/> : <div className="grid h-full place-items-center text-5xl">🍕</div>}</div>
  <div className="p-5"><div className="flex items-center justify-between gap-2"><span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-pizza-red">{item.category}</span><b className="text-lg">${Number(item.price).toFixed(2)}</b></div><h3 className="mt-3 text-xl font-extrabold">{item.itemName}</h3><p className="muted mt-2 flex items-center gap-1 text-sm"><MapPin size={14}/>{item.location}</p><Link href={`/menu/${item._id}`} className="mt-5 flex items-center justify-between border-t border-orange-100 pt-4 text-sm font-bold text-pizza-red">View Details <ArrowUpRight size={17}/></Link></div>
 </article>;
}
