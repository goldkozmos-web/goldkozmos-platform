import type {Metadata} from 'next';
import Link from 'next/link';
import CircleFeed from '../../components/community/CircleUI';

export const metadata:Metadata={
 title:'Paylaşım Çemberi | GoldKozmos Topluluğu',
 description:'GoldKozmos Paylaşım Çemberi’nde kişisel gelişim, özdeğer, ilişkiler ve spiritüel farkındalık üzerine deneyimlerini üyelerle paylaş.',
 alternates:{canonical:'/paylasim-cemberi'},
 robots:{index:true,follow:true},
 openGraph:{title:'Paylaşım Çemberi | GoldKozmos',description:'Kişisel gelişim ve spiritüel farkındalık topluluğunu keşfet.',url:'https://goldkozmos.com/paylasim-cemberi',type:'website'}
};
const schema={
 '@context':'https://schema.org','@type':'CollectionPage','@id':'https://goldkozmos.com/paylasim-cemberi#page',
 url:'https://goldkozmos.com/paylasim-cemberi',name:'GoldKozmos Paylaşım Çemberi',
 description:'Üyelere özel kişisel gelişim ve spiritüel farkındalık topluluğu.',inLanguage:'tr-TR'
};
export default function Page(){return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
 <CircleFeed/>
 <section className="circleAbout" id="circle-about">
   <p className="circleSectionLabel">ÇEMBERİ TANI</p>
   <h2>Burada neleri konuşuyoruz?</h2>
   <p>Paylaşım Çemberi, GoldKozmos üyelerinin kendi deneyimlerini anlatabildiği ve birbirlerinin sorularını dinleyebildiği bir topluluk alanıdır. Paylaşımlar ve üye profilleri giriş yapan üyeler için görünür.</p>
   <div className="circleAboutLinks">
     <Link href="/ruhsal-denge">Ruhsal denge ↗</Link>
     <Link href="/cakralar">Çakralar ↗</Link>
     <Link href="/spirituel-danismanlik">Spiritüel danışmanlık ↗</Link>
     <Link href="/karma-arinmasi">Karma farkındalığı ↗</Link>
   </div>
 </section>
</>;}
