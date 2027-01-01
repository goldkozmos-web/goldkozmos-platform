"use client";
import Link from 'next/link';
import {usePathname} from 'next/navigation';

export default function CircleHero(){
 const pathname=usePathname();
 if(pathname!=='/paylasim-cemberi')return null;
 return <header className="circleHero circleHeroEditorial">
   <div className="circleHeroCopy">
     <p className="circleHeroKicker"><span aria-hidden="true">✦</span> GOLDKOZMOS · TOPLULUK</p>
     <h1>Paylaşım <em>Çemberi</em></h1>
     <p>Deneyimlerini paylaş, başkalarını dinle ve kişisel farkındalık yolculuğunda birlikte ilerle.</p>
     <div className="circleHeroLinks">
       <Link className="circleHeroExplore" href="#circle-start">Akışa git <span aria-hidden="true">↓</span></Link>
       <Link className="circleHeroAboutLink" href="#circle-about">Çemberi tanı <span aria-hidden="true">↗</span></Link>
     </div>
   </div>
   <div className="circleHeroFoot"><span>Üyelere özel paylaşımlar</span><span>Destek ve yorumlar</span><span>Farkındalık konuları</span></div>
 </header>;
}
