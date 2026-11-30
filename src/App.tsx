import { lazy, Suspense, type ReactNode } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ScrollProgress } from "@/components/effects";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { BackToTop } from "@/components/effects/BackToTop";
import { Navigation, Footer } from "@/components/common";

const HomePage = lazy(() => import("@/pages/HomePage").then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const ServicesPageNew = lazy(() => import("@/pages/ServicesPageNew").then((m) => ({ default: m.ServicesPageNew })));
const ServiceBucketDetailPage = lazy(() => import("@/pages/ServiceBucketDetailPage").then((m) => ({ default: m.ServiceBucketDetailPage })));
const ProductsPage = lazy(() => import("@/pages/ProductsPage").then((m) => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import("@/pages/ProductDetailPage").then((m) => ({ default: m.ProductDetailPage })));
const PortfolioPage = lazy(() => import("@/pages/PortfolioPage").then((m) => ({ default: m.PortfolioPage })));
const PortfolioDetailPage = lazy(() => import("@/pages/PortfolioDetailPage").then((m) => ({ default: m.PortfolioDetailPage })));
const CaseStudiesPage = lazy(() => import("@/pages/CaseStudiesPage").then((m) => ({ default: m.CaseStudiesPage })));
const CaseStudyDetailPage = lazy(() => import("@/pages/CaseStudyDetailPage").then((m) => ({ default: m.CaseStudyDetailPage })));
const TeamPage = lazy(() => import("@/pages/TeamPage").then((m) => ({ default: m.TeamPage })));
const CareersPage = lazy(() => import("@/pages/CareersPage").then((m) => ({ default: m.CareersPage })));
const ContactPage = lazy(() => import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const PreviousVersionsPage = lazy(() => import("@/pages/PreviousVersionsPage").then((m) => ({ default: m.PreviousVersionsPage })));
const PaymentPage = lazy(() => import("@/pages/PaymentPage").then((m) => ({ default: m.PaymentPage })));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage").then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsAndConditionsPage = lazy(() => import("@/pages/TermsAndConditionsPage").then((m) => ({ default: m.TermsAndConditionsPage })));
const RefundPolicyPage = lazy(() => import("@/pages/RefundPolicyPage").then((m) => ({ default: m.RefundPolicyPage })));
const LocationPage = lazy(() => import("@/pages/LocationPage").then((m) => ({ default: m.LocationPage })));
const InsightsPage = lazy(() => import("@/pages/InsightsPage").then((m) => ({ default: m.InsightsPage })));
const InsightDetailPage = lazy(() => import("@/pages/InsightDetailPage").then((m) => ({ default: m.InsightDetailPage })));
const Soc2ChecklistPage = lazy(() => import("@/pages/Soc2ChecklistPage").then((m) => ({ default: m.Soc2ChecklistPage })));
const ModernizationRoiPage = lazy(() => import("@/pages/ModernizationRoiPage").then((m) => ({ default: m.ModernizationRoiPage })));

const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-(--color-primary) border-t-transparent rounded-full animate-spin" />
  </div>
);

/** Each page fades in briefly when the route changes. */
const RouteFade = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <main key={pathname} className="ip-route">
      {children}
    </main>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <SmoothScroll />
        <ScrollReveal />
        <ScrollProgress />
        <Navigation />

        <RouteFade>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPageNew />} />
              <Route path="/services/:slug" element={<ServiceBucketDetailPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/portfolio/:slug" element={<PortfolioDetailPage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/previous-versions" element={<PreviousVersionsPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsAndConditionsPage />} />
              <Route path="/refund-policy" element={<RefundPolicyPage />} />
              <Route path="/locations/:slug" element={<LocationPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/:slug" element={<InsightDetailPage />} />
              <Route path="/resources/soc-2-readiness-checklist" element={<Soc2ChecklistPage />} />
              <Route path="/resources/application-modernization-roi-calculator" element={<ModernizationRoiPage />} />
            </Routes>
          </Suspense>
        </RouteFade>

        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
};

export default App;
