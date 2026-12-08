import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

const Solutions = lazy(() => import('./pages/Solutions'));
const HomeLifts = lazy(() => import('./pages/HomeLifts'));
const CommercialLifts = lazy(() => import('./pages/CommercialLifts'));
const MRLElevators = lazy(() => import('./pages/MRLElevators'));
const CapsuleLifts = lazy(() => import('./pages/CapsuleLifts'));
const Services = lazy(() => import('./pages/Services'));
const Technology = lazy(() => import('./pages/Technology'));
const Projects = lazy(() => import('./pages/Projects'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Suspense fallback shown while a route chunk loads. */
export function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading page">
      <span className="spinner" aria-hidden="true" />
    </div>
  );
}

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/solutions"
            element={
              <LazyPage>
                <Solutions />
              </LazyPage>
            }
          />
          <Route
            path="/solutions/home-lifts"
            element={
              <LazyPage>
                <HomeLifts />
              </LazyPage>
            }
          />
          <Route
            path="/solutions/commercial-lifts"
            element={
              <LazyPage>
                <CommercialLifts />
              </LazyPage>
            }
          />
          <Route
            path="/solutions/mrl-elevators"
            element={
              <LazyPage>
                <MRLElevators />
              </LazyPage>
            }
          />
          <Route
            path="/solutions/capsule-lifts"
            element={
              <LazyPage>
                <CapsuleLifts />
              </LazyPage>
            }
          />
          <Route
            path="/services"
            element={
              <LazyPage>
                <Services />
              </LazyPage>
            }
          />
          <Route
            path="/technology"
            element={
              <LazyPage>
                <Technology />
              </LazyPage>
            }
          />
          <Route
            path="/projects"
            element={
              <LazyPage>
                <Projects />
              </LazyPage>
            }
          />
          <Route
            path="/about"
            element={
              <LazyPage>
                <About />
              </LazyPage>
            }
          />
          <Route
            path="/contact"
            element={
              <LazyPage>
                <Contact />
              </LazyPage>
            }
          />
          <Route
            path="*"
            element={
              <LazyPage>
                <NotFound />
              </LazyPage>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
