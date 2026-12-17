import { Navigate, Route, Routes } from 'react-router-dom';
import AboutPage from './components/Pages/AboutPage';
import BlogPage from './components/Pages/BlogPage';
import BlogDetails1 from './components/Pages/BlogDetails1';
import BlogDetails3 from "./components/Pages/BlogDetails3";
import BlogDetails4 from "./components/Pages/BlogDetails4";
import BlogDetails2 from './components/Pages/BlogDetails2';
import BlogDetails5 from './components/Pages/BlogDetails5';
import BlogDetails6 from './components/Pages/BlogDetails6';
import BlogDetails7 from './components/Pages/BlogDetails7';
import BlogDetails8 from './components/Pages/BlogDetails8';
import BlogDetails9 from './components/Pages/BlogDetails9';
import BlogDetails10 from './components/Pages/BlogDetails10';
import BlogDetails11 from './components/Pages/BlogDetails11';
import BlogDetails12 from './components/Pages/BlogDetails12';
import BlogDetails13 from './components/Pages/BlogDetails13';
import BlogDetails14 from './components/Pages/BlogDetails14';
import BlogDetails15 from './components/Pages/BlogDetails15';
import BlogDetails16 from './components/Pages/BlogDetails16';
import BlogDetails17 from './components/Pages/BlogDetails17';
import BlogDetails18 from './components/Pages/BlogDetails18';
import BlogDetails19 from './components/Pages/BlogDetails19';
import BlogDetails20 from './components/Pages/BlogDetails20';
import BlogDetails21 from './components/Pages/BlogDetails21';
import BlogDetails22 from './components/Pages/BlogDetails22';
import BlogDetails23 from './components/Pages/BlogDetails23';
import BlogDetails24 from './components/Pages/BlogDetails24';
import BlogDetails25 from './components/Pages/BlogDetails25';
import BlogDetails26 from './components/Pages/BlogDetails26';
import BlogDetails27 from './components/Pages/BlogDetails27';
import BlogDetails28 from './components/Pages/BlogDetails28';
import BlogDetails29 from './components/Pages/BlogDetails29';
import BlogDetails30 from './components/Pages/BlogDetails30';
import BlogDetails31 from './components/Pages/BlogDetails31';
import BlogDetails32 from './components/Pages/BlogDetails32';
import BlogDetails33 from './components/Pages/BlogDetails33';
import BlogDetails34 from './components/Pages/BlogDetails34';
import BlogDetails35 from './components/Pages/BlogDetails35';
import BlogDetails36 from './components/Pages/BlogDetails36';
import BlogDetails37 from './components/Pages/BlogDetails37';
import BlogDetails38 from './components/Pages/BlogDetails38';
import BlogDetails39 from './components/Pages/BlogDetails39';
import ContactPage from './components/Pages/ContactPage';
import ErrorPage from './components/Pages/ErrorPage';
import Home from './components/Pages/Home';
import WeddingPhotography from './components/Pages/WeddingPhotography';
import Videography from './components/Pages/Videography';
import VideoEditing from './components/Pages/VideoEditing';
import BrandCommercial from './components/Pages/BrandCommercial';
import AlbumDesign from './components/Pages/AlbumDesign';
import EventCoverage from './components/Pages/EventCoverage';
import CinematicTeasers from './components/Pages/CinematicTeasers';
import ServicesPage from './components/Pages/ServicesPage';
import PortfolioPage from './components/Pages/PortfolioPage';
import Layout from './components/Layout';
import FaqPage from './components/Pages/FaqPage';
import PreWeddingPhotography from './components/Pages/PreWeddingPhotography';
import PortraitPhotography from './components/Pages/PortraitPhotography';
import FloatingButtons from './components/FloatingButtons';
import AdminPanel from './admin/AdminPanel';
import PublishedContent from './content/PublishedContent';
import EventGallery from './events/EventGallery';
import EventPoster from './events/EventPoster';

function App() {
  return (
    <>
      <PublishedContent />
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/events/:slug" element={<EventGallery />} />
        <Route path="/events/:slug/qr" element={<EventPoster />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="service" element={<ServicesPage />} />
          <Route path="service/wedding-photography" element={<WeddingPhotography />} />
          <Route path="service/pre-wedding-photography" element={<PreWeddingPhotography />} />
          <Route path="service/portrait-photography" element={<PortraitPhotography />} />
          <Route path="service/videography" element={<Videography />} />
          <Route path="service/video-editing" element={<VideoEditing />} />
          <Route path="service/commercial" element={<BrandCommercial />} />
          <Route path="service/album-design" element={<AlbumDesign />} />
          <Route path="service/event-coverage" element={<EventCoverage />} />
          <Route path="service/cinematic-teasers" element={<CinematicTeasers />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/margazhi-month-wedding-planning-cuddalore" element={<BlogDetails28 />} />
          <Route path="blog/new-year-engagement-wedding-photography-steps-cuddalore" element={<BlogDetails29 />} />
          <Route path="blog/engagement-vs-reception-difference-tamil-wedding" element={<BlogDetails30 />} />
          <Route path="blog/baby-photoshoot-planning-when-to-schedule-cuddalore" element={<BlogDetails31 />} />
          <Route path="blog/maternity-photoshoot-planning-when-to-schedule-cuddalore" element={<BlogDetails32 />} />
          <Route path="blog/birthday-photography-planning-cuddalore" element={<BlogDetails33 />} />
          <Route path="blog/seemantham-valaikappu-photography-planning-cuddalore" element={<BlogDetails34 />} />
          <Route path="blog/gruhapravesam-photography-planning-cuddalore" element={<BlogDetails35 />} />
          <Route path="blog/puberty-ceremony-sadangu-photography-planning-cuddalore" element={<BlogDetails36 />} />
          <Route path="blog/ear-piercing-ceremony-kadhani-vizha-photography-planning-cuddalore" element={<BlogDetails37 />} />
          <Route path="blog/wedding-album-sizes-explained-12x36-12x30-12x24" element={<BlogDetails38 />} />
          <Route path="blog/album-psd-files-what-to-check-before-buying" element={<BlogDetails39 />} />
          <Route
            path="blog/wedding-venues-in-and-around-cuddalore"
            element={<BlogDetails1 />}
          />
          <Route
            path="blog/how-to-prepare-for-your-wedding-shoot"
            element={<BlogDetails2 />}
          />
          <Route
            path="blog/pre-wedding-shoot-locations-cuddalore"
            element={<BlogDetails3 />}
          />
          <Route
            path="blog/candid-vs-traditional-wedding-photography"
            element={<BlogDetails4 />}
          />
          <Route
            path="blog/wedding-day-photography-timeline"
            element={<BlogDetails5 />}
          />
          <Route
            path="blog/wedding-album-design-process"
            element={<BlogDetails6 />}
          />
          <Route
            path="blog/engagement-reception-coverage-tips"
            element={<BlogDetails7 />}
          />
          <Route
            path="blog/villupuram-pondicherry-shoot-locations"
            element={<BlogDetails8 />}
          />
          <Route
            path="blog/how-to-choose-wedding-photographer-cuddalore"
            element={<BlogDetails9 />}
          />
          <Route
            path="blog/cinematic-wedding-films-explained"
            element={<BlogDetails10 />}
          />
          <Route
            path="blog/reception-stage-venue-prep-photos"
            element={<BlogDetails11 />}
          />
          <Route
            path="blog/monsoon-wedding-photo-planning-cuddalore"
            element={<BlogDetails12 />}
          />
          <Route
            path="blog/haldi-mehndi-photography-tips"
            element={<BlogDetails13 />}
          />
          <Route
            path="blog/golden-hour-wedding-portraits-cuddalore"
            element={<BlogDetails14 />}
          />
          <Route
            path="blog/family-group-photos-wedding-tips"
            element={<BlogDetails15 />}
          />
          <Route
            path="blog/wedding-teaser-vs-full-wedding-film"
            element={<BlogDetails16 />}
          />
          <Route
            path="blog/what-to-ask-wedding-photographer-before-booking"
            element={<BlogDetails17 />}
          />
          <Route
            path="blog/muhurtham-time-wedding-photography-planning"
            element={<BlogDetails18 />}
          />
          <Route
            path="blog/december-wedding-photography-planning-cuddalore"
            element={<BlogDetails19 />}
          />
          <Route
            path="blog/pongal-thai-month-wedding-photography-cuddalore"
            element={<BlogDetails20 />}
          />
          <Route
            path="blog/valentines-season-pre-wedding-shoot-cuddalore"
            element={<BlogDetails21 />}
          />
          <Route path="blog/one-or-two-wedding-photographers-cuddalore" element={<BlogDetails22 />} />
          <Route path="blog/pondicherry-pre-wedding-shoot-planning-cuddalore" element={<BlogDetails23 />} />
          <Route path="blog/small-intimate-wedding-photography-cuddalore" element={<BlogDetails24 />} />
          <Route path="blog/january-wedding-photography-planning-cuddalore" element={<BlogDetails25 />} />
          <Route path="blog/engagement-nichayathartham-photoshoot-cuddalore" element={<BlogDetails26 />} />
          <Route path="blog/candid-vs-traditional-wedding-photography-difference" element={<BlogDetails27 />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FaqPage />} />
          {/* Retired template demo and filler pages redirect to real sections */}
          <Route path="team" element={<Navigate to="/about" replace />} />
          <Route path="team/*" element={<Navigate to="/about" replace />} />
          <Route path="portfolio/:portfolioDetailsId" element={<Navigate to="/portfolio" replace />} />
          <Route path="case-study/:caseStudyDetailsId" element={<Navigate to="/portfolio" replace />} />
          <Route path="photography-agency" element={<Navigate to="/" replace />} />
          <Route path="digital-agency" element={<Navigate to="/" replace />} />
          <Route path="marketing-agency" element={<Navigate to="/" replace />} />
          <Route path="freelancer-agency" element={<Navigate to="/" replace />} />
          <Route path="architecture-agency" element={<Navigate to="/" replace />} />
          <Route path="creative-solution" element={<Navigate to="/" replace />} />
          <Route path="personal-portfolio" element={<Navigate to="/" replace />} />
          <Route path="creative-portfolio" element={<Navigate to="/" replace />} />
          <Route path="showcase-portfolio" element={<Navigate to="/" replace />} />
          <Route path="case-study-showcase" element={<Navigate to="/" replace />} />
          <Route path="video-showcase" element={<Navigate to="/" replace />} />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <FloatingButtons />
    </>
  );
}

export default App;

