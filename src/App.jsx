import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown } from '@phosphor-icons/react/ArrowDown';
import { ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { ArrowUp } from '@phosphor-icons/react/ArrowUp';
import { BookOpen } from '@phosphor-icons/react/BookOpen';
import { List } from '@phosphor-icons/react/List';
import { PaperPlaneTilt } from '@phosphor-icons/react/PaperPlaneTilt';
import { CaretLeft } from '@phosphor-icons/react/CaretLeft';
import { CaretRight } from '@phosphor-icons/react/CaretRight';
import { DownloadSimple } from '@phosphor-icons/react/DownloadSimple';
import { X } from '@phosphor-icons/react/X';
import { CopySimple } from '@phosphor-icons/react/CopySimple';
import { Check } from '@phosphor-icons/react/Check';
import { EnvelopeSimple } from '@phosphor-icons/react/EnvelopeSimple';
import { InstagramLogo } from '@phosphor-icons/react/InstagramLogo';
import { LinkedinLogo } from '@phosphor-icons/react/LinkedinLogo';
import { sections, grades, digital, studentSets, email, catalog, catalogPages } from './content';
import '@fontsource-variable/figtree';

const art = key => '/gorseller/' + key + '.webp';

function Header({ open }) {
  const [expanded, setExpanded] = useState(false);
  const [current, setCurrent] = useState('');
  const header = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    const blocks = sections.map(([id]) => document.getElementById(id));
    const locate = () => {
      const top = Math.min(250, window.innerHeight * 0.4);
      const block = blocks.find(el => {
        const rect = el.getBoundingClientRect();
        return rect.top <= top && rect.bottom > top;
      });
      setCurrent(block?.id || '');
    };
    locate();
    window.addEventListener('scroll', locate, { passive: true });
    return () => window.removeEventListener('scroll', locate);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const closeOutside = e => {
      if (!header.current.contains(e.target)) setExpanded(false);
    };
    const onEscape = e => {
      if (e.key === 'Escape') {
        setExpanded(false);
        menu.current.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, [expanded]);

  const launch = type => {
    if (expanded) menu.current.focus();
    setExpanded(false);
    open(type);
  };

  return (
    <header ref={header} className="header">
      <a href="#baslangic" className="brand" aria-label="Educat Life ana sayfa" onClick={() => setExpanded(false)}>
        <img width="560" height="314" src={art('educat-life')} alt="Educat Life" />
      </a>
      <button ref={menu} type="button" aria-expanded={expanded} aria-controls="menu" aria-label={expanded ? 'Menüyü kapat' : 'Menüyü aç'}
        className="mobile-nav round" onClick={() => setExpanded(!expanded)}>
        {expanded ? <X weight="bold"/> : <List weight="bold"/>}
      </button>
      <nav id="menu" aria-label="Ana menü" className={expanded ? 'menu open' : 'menu'}>
        {sections.map(([id, label]) =>
          <a key={id} href={'#' + id} aria-current={id === current ? 'location' : undefined} onClick={() => setExpanded(false)}>{label}</a>
        )}
        <button className="catalog-link" onClick={() => launch('catalog')} aria-haspopup="dialog">
          <BookOpen size={20} weight="bold"/> Katalog
        </button>
      </nav>
      <button className="button contact-button" onClick={() => launch('contact')} aria-haspopup="dialog">
        İletişime Geç <PaperPlaneTilt weight="bold"/>
      </button>
    </header>
  );
}

function Welcome() {
  const scene = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={scene} id="baslangic" className="welcome" aria-labelledby="main-heading">
      <picture className="landscape">
        <source media="(max-width: 680px), (max-aspect-ratio: 4/5)" srcSet={art('bahce-mobil')}/>
        <img src={art('bahce')} alt="Educat Life’ın iki öğrencisi ve turkuaz kapüşonlu kedileri çiçekli bir bahçede el sallıyor." fetchPriority="high" />
      </picture>
      <div className="intro">
        <h1 id="main-heading">Sosyal Duygusal Öğrenme <br/>ve <em>Yaşam Becerileri</em></h1>
        <p>Educat Life ile 5 yaştan 6. sınıfa kadar çocuklar oyunlar, hikâyeler ve atölyelerle kendilerini tanımayı, duygularını yönetmeyi ve birlikte çözüm üretmeyi öğrenir.</p>
        <a className="button discover" href="#program">Programı Keşfet <ArrowDown weight="bold" /></a>
      </div>
    </section>
  );
}

function Program({ open }) {
  return (
    <section id="program" className="section">
      <div className="wrap split">
        <div>
          <span className="kicker"><span lang="en">Educat Life</span> nedir?</span>
          <h2>Yaşama hazırlayan,<br/><em>deneyimle geliştiren.</em></h2>
          <p>Bir arkadaşının üzgün olduğunu nasıl anlarsın? Birlikte karar verirken herkesin fikrini nasıl duyarsın? Çocuklar Yaşam Atölyesi’nde bu soruların yanıtlarını oyun ve grup çalışmalarıyla keşfeder.</p>
          <p>Program, CASEL’in beş sosyal duygusal öğrenme alanını yaratıcı düşünme, kendini ifade etme, finansal ve dijital okuryazarlık gibi yaşam becerileriyle birleştirir. Türkiye Yüzyılı Maarif Modeli ile uyumludur.</p>
          <button className="text-action" onClick={() => open('catalog')} aria-haspopup="dialog">
            <BookOpen weight="bold" /> Kataloğu İncele
          </button>
        </div>
        <img className="feature-image" src={art('atolye')} alt="Öğretmen ve çocuklar sınıfta duygu kartlarıyla çalışıyor." loading="lazy" width="1344" height="896"/>
      </div>
    </section>
  );
}

function Workshop() {
  const [index, setIndex] = useState(0);
  const grade = grades[index];
  return (
    <section id="atolye" className="section mint">
      <div className="wrap">
        <div className="center">
          <span className="kicker">Haftada bir ders saati</span>
          <h2>Yaşam Atölyesi</h2>
          <p>Sınıf düzeyini seçin, çocukların yıl boyunca hangi beceriler üzerinde çalıştığını keşfedin.</p>
          <div role="group" aria-label="Sınıf düzeyi" className="options">
            {grades.map(({label}, i) =>
              <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>
            )}
          </div>
        </div>
        <div className="split workshop-content">
          <img className="feature-image" src={art('proje')} alt="Çocuklar yıl sonu projelerini aileleriyle paylaşıyor." loading="lazy" width="1344" height="896"/>
          <div aria-live="polite" aria-atomic="true" key={index} className="changing">
            <h3>{grade.title}</h3>
            <p>{grade.summary}</p>
            <ul>{grade.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            <div className="project">
              <strong>Yıl sonu paylaşımı</strong>
              <p>{grade.show}</p>
            </div>
          </div>
        </div>
        <p className="footnote">Her okuldan bir proje <strong>LifeSET Sosyal Etki Zirvesi</strong>’ne katılır. Çocuklar projelerini sunar ve zirvede ilk üç proje seçilir.</p>
      </div>
    </section>
  );
}

function Sets() {
  const [index, setIndex] = useState(0);
  const [image, title, description] = studentSets[index];
  const move = n => setIndex(i => (i + n + studentSets.length) % studentSets.length);
  return (
    <section id="setler" className="section">
      <div className="wrap center">
        <span className="kicker" lang="en">Educat Life</span>
        <h2>Öğrenci Setleri</h2>
        <div className="products" role="group" aria-label="Set içeriği">
          <button className="round" aria-label="Önceki materyal" onClick={() => move(-1)}><CaretLeft weight="bold"/></button>
          <div aria-live="polite" aria-atomic="true" key={index} className="changing">
            <img src={art(image)} alt={title} loading="lazy"/>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
          <button className="round" aria-label="Sonraki materyal" onClick={() => move(1)}><CaretRight weight="bold"/></button>
        </div>
        <div className="dots" role="group" aria-label="Materyal seçin">
          {studentSets.map(([,name],i) => <button key={name} aria-label={name} aria-pressed={index === i} onClick={() => setIndex(i)} />)}
        </div>
      </div>
    </section>
  );
}

function Hub() {
  const [index, setIndex] = useState(0);
  return (
    <section id="educathub" className="section sky">
      <div className="wrap split">
        <div>
          <span className="kicker">Dijital içerikler</span>
          <h2>EducatHub</h2>
          <div className="hub-options">
            {digital.map(([image, label, description], i) =>
              <div key={image}>
                <button aria-expanded={i === index} aria-disabled={i === index} aria-controls={image + '-info'} onClick={() => setIndex(i)}>
                  {label} <CaretRight weight="bold"/>
                </button>
                <p id={image + '-info'} hidden={i !== index}>{description}</p>
              </div>
            )}
          </div>
          <a className="text-action" href="https://www.educathub.com/" target="_blank" rel="noreferrer">EducatHub’a Git <ArrowUpRight weight="bold"/></a>
        </div>
        <img className="feature-image changing" key={index} src={art(digital[index][0])} alt={'EducatHub ekranı — ' + digital[index][1]} loading="lazy" />
      </div>
    </section>
  );
}

function Families({ open }) {
  return (
    <section className="section">
      <div className="wrap split">
        <img className="feature-image" width="1344" height="896" src={art('aile')} alt="Evde ailesiyle bir duygu kartı etkinliği yapan öğrenci." loading="lazy"/>
        <div>
          <span className="kicker">Öğretmen ve aile katılımı</span>
          <h2>Okuldan aileye uzanan <em>gelişim yolculuğu.</em></h2>
          <p>Öğretmenler eğitimlerde atölyeleri deneyimler ve yıl boyunca mentörlük desteği alır. Aileler bilgilendirme mektupları ve kısa ev etkinlikleriyle çocukların öğrendiklerine eşlik eder.</p>
          <button className="button" onClick={() => open('contact')} aria-haspopup="dialog">İletişime Geç <PaperPlaneTilt weight="bold"/></button>
        </div>
      </div>
    </section>
  );
}

function Catalog() {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(false);
  const last = catalogPages.length;
  const go = n => {
    setZoom(false);
    setPage(p => Math.max(1, Math.min(p + n, last)));
  };
  useEffect(() => {
    function onKey(e) {
      if (zoom) return;
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);
  return (
    <>
      <h2 id="dialog-title">Educat Life Kataloğu</h2>
      <div className="viewer" key={page}>
        <button className={zoom ? 'zoomed' : ''} aria-label={zoom ? 'Sayfayı küçült' : 'Sayfayı büyüt'} onClick={() => setZoom(!zoom)}>
          <img src={'/katalog/katalog-' + page + '.webp'} alt={catalogPages[page-1]} width="1664" height="1172"/>
        </button>
      </div>
      <div className="catalog-tools">
        <div className="pager">
          <button className="round" disabled={page === 1} aria-label="Önceki sayfa" onClick={() => go(-1)}><CaretLeft weight="bold" /></button>
          <span aria-live="polite">{page} / {last}</span>
          <button className="round" disabled={page === last} aria-label="Sonraki sayfa" onClick={() => go(1)}><CaretRight weight="bold" /></button>
        </div>
        <a className="text-action" href={catalog} download><DownloadSimple weight="bold"/> PDF’yi İndir</a>
      </div>
    </>
  );
}

function Contact() {
  const [message, setMessage] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage('E-posta adresi kopyalandı.');
    } catch {
      setMessage('Adresi seçip kopyalayabilirsiniz.');
    }
  }
  return (
    <>
      <img width="216" height="162" src={art('arkadaslar')} alt=""/>
      <h2 id="dialog-title">İletişime Geç</h2>
      <p>Educat Life’ı okulunuza taşımak veya program hakkında bilgi almak için bize yazın.</p>
      <div className="email-box">
        <a href={'mailto:' + email}><EnvelopeSimple weight="bold"/>{email}</a>
        <button className="round" aria-label="E-posta adresini kopyala" onClick={copy}>
          {message.startsWith('E-') ? <Check weight="bold"/> : <CopySimple weight="bold"/>}
        </button>
      </div>
      <small role="status">{message}</small>
      <div className="social">
        <a href="https://www.instagram.com/educatlife/" target="_blank" rel="noreferrer"><InstagramLogo/> Instagram</a>
        <a href="https://www.linkedin.com/company/educatlife/" target="_blank" rel="noreferrer"><LinkedinLogo/> LinkedIn</a>
      </div>
    </>
  );
}

function Dialog({ type, close }) {
  const ref = useRef(null);
  // Close before React removes the element so the browser can restore focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className={type} aria-labelledby="dialog-title" onCancel={close}
      onClick={e => { if (e.target === ref.current) close(); }}>
      <div className="dialog-body">
        <button className="round close" aria-label="Kapat" onClick={close}><X weight="bold"/></button>
        {type === 'catalog' ? <Catalog /> : <Contact />}
      </div>
    </dialog>
  );
}

export function App() {
  const [dialog, setDialog] = useState(null);
  return (
    <>
      <a href="#program" className="skip">Programa geç</a>
      <Header open={setDialog}/>
      <main>
        <Welcome/>
        <Program open={setDialog}/>
        <Workshop/>
        <Sets/>
        <Hub/>
        <Families open={setDialog}/>
      </main>
      <footer>
        <div className="wrap footer-inner">
          <a href="#baslangic" aria-label="Educat Life ana sayfa"><img width="106" height="59" src={art('educat-life')} alt="Educat Life"/></a>
          <a href={'mailto:' + email}>{email}</a>
          <button onClick={() => setDialog('catalog')}>Katalog</button>
          <a href="#baslangic" aria-label="Başa dön" className="round"><ArrowUp weight="bold" /></a>
        </div>
      </footer>
      {dialog && <Dialog type={dialog} close={() => setDialog(null)}/>}
    </>
  );
}
