import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Suspense, lazy } from 'react';

// Main Website Imports
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const WorkWithUs = lazy(() => import('./pages/WorkWithUs'));
const Restaurant = lazy(() => import('./pages/Restaurant'));
const DemoLayout = lazy(() => import('./pages/DemoLayout'));

// Dynamic Demo Components
const demoPages = import.meta.glob('./pages/demo*/*.jsx');

const MainLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen bg-slate-50 text-brand-deep font-sans">
    <Navbar />
    <main className="flex-grow pt-16">
      {children}
    </main>
    <Footer />
  </div>
);

function App() {
  const demos = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <Router>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <Routes>
          {/* Main Website Routes */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/about" element={<MainLayout><About /></MainLayout>} />
          <Route path="/work-with-us" element={<MainLayout><WorkWithUs /></MainLayout>} />
          <Route path="/restaurant" element={<MainLayout><Restaurant /></MainLayout>} />

          {/* Dynamic Demo Routes */}
          {demos.map((id) => {
            const homePath = `./pages/demo${id}/Home.jsx`;
            const aboutPath = `./pages/demo${id}/About.jsx`;
            const menuPath = `./pages/demo${id}/Menu.jsx`;
            const locationPath = `./pages/demo${id}/Location.jsx`;
            const bookingPath = `./pages/demo${id}/Booking.jsx`;
            const orderPath = `./pages/demo${id}/OrderOnline.jsx`;
            const galleryPath = `./pages/demo${id}/Gallery.jsx`;
            const tastingPath = `./pages/demo${id}/TastingMenu.jsx`;
            const winePath = `./pages/demo${id}/WineList.jsx`;

            // Only lazy load if the file exists in the glob import
            const DemoHome = demoPages[homePath] ? lazy(demoPages[homePath]) : () => <div>Home Not Found</div>;
            const DemoAbout = demoPages[aboutPath] ? lazy(demoPages[aboutPath]) : null;
            const DemoMenu = demoPages[menuPath] ? lazy(demoPages[menuPath]) : null;
            const DemoLocation = demoPages[locationPath] ? lazy(demoPages[locationPath]) : null;
            const DemoBooking = demoPages[bookingPath] ? lazy(demoPages[bookingPath]) : null;
            const DemoOrder = demoPages[orderPath] ? lazy(demoPages[orderPath]) : null;
            const DemoGallery = demoPages[galleryPath] ? lazy(demoPages[galleryPath]) : null;
            const DemoTasting = demoPages[tastingPath] ? lazy(demoPages[tastingPath]) : null;
            const DemoWine = demoPages[winePath] ? lazy(demoPages[winePath]) : null;

            return (
              <Route key={id} path={`/demo/${id}`} element={<DemoLayout demoId={id} />}>
                <Route index element={<DemoHome />} />
                {DemoAbout && <Route path="about" element={<DemoAbout />} />}
                {DemoMenu && <Route path="menu" element={<DemoMenu />} />}
                {DemoLocation && <Route path="location" element={<DemoLocation />} />}
                {DemoBooking && <Route path="book" element={<DemoBooking />} />}
                {DemoBooking && <Route path="reservation" element={<DemoBooking />} />}
                {DemoOrder && <Route path="order" element={<DemoOrder />} />}
                {DemoGallery && <Route path="gallery" element={<DemoGallery />} />}
                {DemoTasting && <Route path="tasting-menu" element={<DemoTasting />} />}
                {DemoWine && <Route path="wine-list" element={<DemoWine />} />}
              </Route>
            );
          })}
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
