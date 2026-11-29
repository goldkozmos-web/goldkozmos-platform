"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { goldBlogArticles, type GoldBlogArticle } from "../data/goldblogArticles";

const blogDate = (date: string) => new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

const categoryImages = {
  "genel-rehber": "/images/services/goldblog/categories/spirituel-stoa.webp",
  "spirituel-stoa": "/images/services/goldblog/categories/spirituel-stoa.webp",
  "iliski-rezonansi": "/images/services/goldblog/categories/iliski-rezonansi.webp",
  "kendilik-rezonansi": "/images/services/goldblog/categories/kendilik-rezonansi.webp",
  "bolluk-rezonansi": "/images/services/goldblog/categories/bolluk-rezonansi.webp",
  "goldkozmos-gunlugu": "/images/services/goldblog/categories/goldkozmos-gunlugu.webp",
};

const loveArticles = goldBlogArticles.filter((article) => article.categoryKey === "iliski-rezonansi");

export default function GoldBlogEditorial() {
  const [selectedArticle, setSelectedArticle] = useState<GoldBlogArticle | null>(null);
  // Older shared reader links open in the same on-page reader.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("yazi");
    if (slug) {
      const article = loveArticles.find((item) => item.slug === slug);
      if (article) setSelectedArticle(article);
      window.history.replaceState(null, "", "/goldblog");
    }
  }, []);
  useEffect(() => {
    if (!selectedArticle) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedArticle(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedArticle]);

  const visibleArticles = loveArticles;
  const openArticle = (article: GoldBlogArticle) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setSelectedArticle(article);
  };
  return (
    <div className="goldBlogEditorial">
      <header className="gbeHero">
        <div className="gbeHeroArt" aria-hidden="true"><Image src="/images/platform/goldblog-premium.webp" alt="" fill sizes="(max-width:760px) 100vw, 65vw" priority /></div>
        <div className="gbeHeroInner">
          <p className="gbeEyebrow">GOLDKOZMOS · DÜŞÜNCE VE KEŞİF</p>
          <h1>Gold<span>Blog</span><i aria-hidden="true">✦</i></h1>
          <p className="gbeIntro">Kendini anlamaya bir sayfa aç.</p>
          <p className="gbeHeroNote">Aşk ve ilişkilerde yaşadıklarını anlamana,<br />kendine yeniden yaklaşmana eşlik eden yazılar.</p>
          <a className="gbeHeroLink" href="#yazilar">Yazıları keşfet <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      <section className="gbeLibrary" id="yazilar" aria-labelledby="library-title">
        <div className="gbeSectionHead"><div><p className="gbeEyebrow">AŞK VE İLİŞKİLER ÜZERİNE</p><h2 id="library-title">Kendine yakın gelen yerden oku.</h2><p className="gbeSectionNote">Aşk, güven ve ilişkide kendine alan açmak üzerine.</p></div><span className="gbeCount" aria-live="polite">{loveArticles.length} aşk yazısı</span></div>
        <div className="gbeFilters" aria-label="Yazı konusu"><button type="button" aria-pressed="true">Aşk &amp; İlişkiler</button></div>
        <div className="gbeArticleGrid" role="region" aria-label="Aşk ve ilişki yazıları" tabIndex={0}>{visibleArticles.map((article) => <Link className="gbeArticleCard" key={article.slug} href={`/goldblog/${article.slug}`} onClick={openArticle(article)}>
          <div className="gbeArticleImage"><Image src={article.image || categoryImages[article.categoryKey]} alt="" fill sizes="(max-width: 760px) 92vw, 520px" /><span className="gbeArticleCategory">{article.category}</span><span className="gbeArticleEmblem" aria-hidden="true">✦</span></div><div className="gbeArticleBody"><h3>{article.title}</h3><p className="gbeArticleDescription">{article.description}</p>{article.publishedAt && <time className="gbeCardDate" dateTime={article.publishedAt}>{blogDate(article.publishedAt)}</time>}<div className="gbeArticleBottom"><span><svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/></svg>{article.readingTime} okuma</span><b>Yazıyı oku <span aria-hidden="true">↗</span></b></div></div>
        </Link>)}</div>
      </section>
      <div className="gbeClosing"><span aria-hidden="true">✦</span><p>Her fark ediş,<br /><em>kendine bir adım daha.</em></p><Link href="/calismalar">Kendi yolculuğuna alan aç →</Link></div>
      {selectedArticle && <div className="gbeReaderBackdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedArticle(null); }}>
        <article className="gbeReader" role="dialog" aria-modal="true" aria-labelledby="gbe-reader-title">
          <header className="gbeReaderHeader"><div><p className="gbeEyebrow">{selectedArticle.category}</p><h2 id="gbe-reader-title">{selectedArticle.title}</h2><p>{selectedArticle.readingTime} okuma</p></div><button type="button" aria-label="Yazıyı kapat" onClick={() => setSelectedArticle(null)}>×</button></header>
          {selectedArticle.image && <div className="gbeReaderImage"><Image src={selectedArticle.image} alt={selectedArticle.title} fill sizes="(max-width:760px) 100vw, 900px" priority /></div>}
          <div className="gbeReaderContent">
            <p className="gbeReaderLead">{selectedArticle.description}</p>
            {selectedArticle.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {selectedArticle.sections?.map((section) => <section key={section.id}><h3>{section.title}</h3>{section.subtitle && <p>{section.subtitle}</p>}{section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>)}
            {selectedArticle.cta && <div className="gbeReaderCta"><p>{selectedArticle.cta.description}</p><Link href={selectedArticle.cta.href} onClick={() => setSelectedArticle(null)}>{selectedArticle.cta.label} ↗</Link></div>}
          </div>
        </article>
      </div>}
    </div>
  );
}
