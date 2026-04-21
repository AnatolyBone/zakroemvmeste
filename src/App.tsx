import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import StoryPage from './pages/StoryPage';
import AdminPage from './pages/admin/AdminPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Admin - no header/footer */}
        <Route path="/admin" element={<AdminPage />} />

        {/* Public routes with layout */}
        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path="/story/:slug" element={
          <Layout>
            <StoryPage />
          </Layout>
        } />
        <Route path="/privacy" element={
          <Layout>
            <PrivacyPage />
          </Layout>
        } />
        <Route path="/terms" element={
          <Layout>
            <TermsPage />
          </Layout>
        } />

        {/* 404 */}
        <Route path="*" element={
          <Layout>
            <div className="max-w-6xl mx-auto px-4 py-20 text-center">
              <div className="text-8xl mb-6">🔍</div>
              <h1 className="text-3xl font-bold text-slate-800 mb-4">Страница не найдена</h1>
              <p className="text-slate-500 mb-8">Возможно, адрес изменился или страница была удалена.</p>
              <a href="/" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                На главную
              </a>
            </div>
          </Layout>
        } />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
