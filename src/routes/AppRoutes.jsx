import { Route, Routes } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { AboutPage } from '../pages/AboutPage';
import { BlogPage } from '../pages/BlogPage';
import { BlogPostPage } from '../pages/BlogPostPage';
import { DiningPage } from '../pages/DiningPage';
import { FacilitiesPage } from '../pages/FacilitiesPage';
import { GalleryPage } from '../pages/GalleryPage';
import { HomePage } from '../pages/HomePage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PoliciesPage } from '../pages/PoliciesPage';
import { ReviewsPage } from '../pages/ReviewsPage';
import { RoomDetailPage } from '../pages/RoomDetailPage';
import { RoomsPage } from '../pages/RoomsPage';

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/rooms/:slug" element={<RoomDetailPage />} />
        <Route path="/dining" element={<DiningPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contactus" element={<ContactUsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/policies" element={<PoliciesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
