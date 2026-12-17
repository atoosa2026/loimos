import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageContext';

export default function BookWholeOverviewPage() {
  const { lang } = useLang();
  const isEn = lang === 'en';

  return (
    <>
      <Navbar />

      <main className="section">
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <span className="section-eyebrow">
              {isEn ? 'Weddings, Corporate & Retreats' : 'Bröllop, Företag & Retreats'}
            </span>
            <h1 className="section-title">
              {isEn ? 'Book all of Loimos – Overview' : 'Boka hela Loimos – Våra upplägg'}
            </h1>
            <p className="section-lead">
              {isEn
                ? 'Explore our tailored packages for booking the entire venue exclusively on Holmön, or go straight to our inquiry form.'
                : 'Läs mer om våra olika upplägg för att abonnera hela anläggningen på Holmön, eller gå direkt vidare till vår intresseanmälan.'}
            </p>
          </div>

          <div className="cards-3" style={{ marginBottom: '2.5rem' }}>
            <article className="card">
              <img src="/images/boka-brollop.jpeg" alt="Weddings at Loimos" className="card-img" />
              <div className="card-body">
                <h3>{isEn ? 'Weddings & Celebrations' : 'Bröllop & Högtider'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: '0.5rem 0 1.25rem' }}>
                  {isEn
                    ? 'Barn, outdoor dance floor, two stages, outdoor kitchen, and beachside setting for your celebration.'
                    : 'Dansloge, dansbana, två scener, utekök och strandnära miljö för ert firande.'}
                </p>
                <div className="card-footer">
                  <Link to="/brollop" className="btn-outline" style={{ textDecoration: 'none' }}>
                    {isEn ? 'Read more about weddings →' : 'Läs mer om bröllop →'}
                  </Link>
                </div>
              </div>
            </article>

            <article className="card">
              <img src="/images/boka-foretag.jpeg" alt="Corporate at Loimos" className="card-img" />
              <div className="card-body">
                <h3>{isEn ? 'Corporate & Conferences' : 'Företag & Konferens'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: '0.5rem 0 1.25rem' }}>
                  {isEn
                    ? 'Combine meetings with wood-fired pizza, nature walks, and the luxury package ”Så Mycket Bättre”.'
                    : 'Kombinera möten med vedugnsbakad pizza, naturvandring och lyxpaketet ”Så Mycket Bättre”.'}
                </p>
                <div className="card-footer">
                  <Link to="/foretag" className="btn-outline" style={{ textDecoration: 'none' }}>
                    {isEn ? 'Read more about corporate →' : 'Läs mer om företag →'}
                  </Link>
                </div>
              </div>
            </article>

            <article className="card">
              <img src="/images/boka-retreat-traningslager.jpeg" alt="Retreats at Loimos" className="card-img" />
              <div className="card-body">
                <h3>{isEn ? 'Retreats & Training Camps' : 'Retreats & Träningsläger'}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: '0.5rem 0 1.25rem' }}>
                  {isEn
                    ? 'Sea-view yoga studio, sauna garden, cold plunges, and tranquility on Holmön.'
                    : 'Yogastudio med havsutsikt, bastuträdgård, kallbad och stillhet på Holmön.'}
                </p>
                <div className="card-footer">
                  <Link to="/retreats" className="btn-outline" style={{ textDecoration: 'none' }}>
                    {isEn ? 'Read more about retreats →' : 'Läs mer om retreats →'}
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <div className="corp-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--serif)', color: 'var(--forest)', fontSize: '1.35rem', marginBottom: '0.25rem' }}>
                {isEn ? 'Already know what you are dreaming of?' : 'Vet ni redan vad ni drömmer om?'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                {isEn
                  ? 'Customize venues, equipment, food, and activities in our inquiry form.'
                  : 'Skräddarsy lokaler, utrustning, mat och aktiviteter direkt i vår intresseanmälan.'}
              </p>
            </div>
            <Link to="/intresseanmalan" className="btn-primary" style={{ textDecoration: 'none' }}>
              {isEn ? 'Go to inquiry form →' : 'Skicka intresseanmälan →'}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}