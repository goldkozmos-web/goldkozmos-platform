"use client";
import Link from 'next/link';
import {usePathname} from 'next/navigation';

const tabs=[
 {href:'/paylasim-cemberi',label:'Akış',icon:'M4 5h16v4H4zM4 12h16v7H4z'},
 {href:'/paylasim-cemberi/kaydettiklerim',label:'Kaydettiklerim',icon:'M6 3h12v18l-6-4-6 4z'},
 {href:'/bildirimler',label:'Bildirimler',icon:'M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8h18c0-1-3-1-3-8M9 20h6'}
];
export default function CircleNavigation(){
 const pathname=usePathname();
 return <nav className="circleNavigation" aria-label="Topluluk gezinmesi">{tabs.map(tab=><Link key={tab.href} href={tab.href} aria-current={pathname===tab.href?'page':undefined}>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={tab.icon}/></svg>{tab.label}
 </Link>)}</nav>;
}
