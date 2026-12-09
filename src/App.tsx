import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { routerBasename } from '@/lib/asset';
import { MotionProvider } from '@/providers/MotionProvider';
import { EraProvider } from '@/providers/EraProvider';
import { Layout } from '@/components/shell/Layout';
import { ScrollToTop } from '@/components/shell/ScrollToTop';
import { PageSkeleton } from '@/components/shell/PageSkeleton';
import Home from '@/pages/Home';
import Chapter from '@/pages/Chapter';
import Watch from '@/pages/Watch';
import NotFound from '@/pages/NotFound';

const Products = lazy(() => import('@/pages/Products'));
const ProductDetail = lazy(() => import('@/pages/ProductDetail'));
const People = lazy(() => import('@/pages/People'));
const PersonDetail = lazy(() => import('@/pages/PersonDetail'));
const Data = lazy(() => import('@/pages/Data'));
const Sources = lazy(() => import('@/pages/Sources'));
const Compare = lazy(() => import('@/pages/Compare'));
const About = lazy(() => import('@/pages/About'));
const Summary = lazy(() => import('@/pages/Summary'));

export default function App() {
  return (
    <MotionProvider>
      <EraProvider>
        <BrowserRouter basename={routerBasename}>
          <ScrollToTop />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/chapters" element={<Home />} />
              <Route path="/chapter/:slug" element={<Chapter />} />
              <Route path="/watch" element={<Watch />} />
              <Route path="/products" element={
                <Suspense fallback={<PageSkeleton />}><Products /></Suspense>
              } />
              <Route path="/products/:slug" element={
                <Suspense fallback={<PageSkeleton />}><ProductDetail /></Suspense>
              } />
              <Route path="/compare" element={
                <Suspense fallback={<PageSkeleton />}><Compare /></Suspense>
              } />
              <Route path="/people" element={
                <Suspense fallback={<PageSkeleton />}><People /></Suspense>
              } />
              <Route path="/people/:slug" element={
                <Suspense fallback={<PageSkeleton />}><PersonDetail /></Suspense>
              } />
              <Route path="/data" element={
                <Suspense fallback={<PageSkeleton />}><Data /></Suspense>
              } />
              <Route path="/sources" element={
                <Suspense fallback={<PageSkeleton />}><Sources /></Suspense>
              } />
              <Route path="/about" element={
                <Suspense fallback={<PageSkeleton />}><About /></Suspense>
              } />
              <Route path="/summary" element={
                <Suspense fallback={<PageSkeleton />}><Summary /></Suspense>
              } />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </EraProvider>
    </MotionProvider>
  );
}
