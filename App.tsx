import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';

import { AuthProvider } from './src/context/AuthContext';
import Navbar from './src/components/Navbar';
import Hero from './src/components/Hero';
import Services from './src/components/Services';
import Portfolio from './src/components/Portfolio';
import WhyUs from './src/components/WhyUs';
import ResultadosSection from './src/components/ResultadosSection';
import FAQSection from './src/components/FAQSection';
import AsistenteSection from './src/components/AsistenteSection';
import TestimoniosSection from './src/components/TestimoniosSection';
import ContactForm from './src/components/ContactForm';
import Footer from './src/components/Footer';
import MagneticCursor from './src/components/ui/MagneticCursor';
import NoiseOverlay from './src/components/ui/NoiseOverlay';
import PlagoIntro from './src/components/ui/PlagoIntro';
import ScrollProgress from './src/components/ui/ScrollProgress';
// Rutas secundarias en chunks aparte: la home no necesita cargar Academy ni Blog.
const Academy = lazy(() => import('./src/pages/Academy'));
const CourseDetail = lazy(() => import('./src/pages/CourseDetail'));
const CourseLearn = lazy(() => import('./src/pages/CourseLearn'));
const BancoConocimiento = lazy(() => import('./src/pages/BancoConocimiento'));
const Servicios = lazy(() => import('./src/pages/Servicios'));
const ServicioPage = lazy(() => import('./src/pages/ServicioPage'));
const ServicioCiudad = lazy(() => import('./src/pages/ServicioCiudad'));
const Trayectoria = lazy(() => import('./src/pages/Trayectoria'));
// Zonas ocultadas — las páginas siguen en src/pages pero no son accesibles via routing.
const Blog = lazy(() => import('./src/pages/Blog'));
const BlogArticle = lazy(() => import('./src/pages/BlogArticle'));
const NotFound = lazy(() => import('./src/pages/NotFound'));
const Combos = lazy(() => import('./src/pages/Combos'));
const SobreNosotros = lazy(() => import('./src/pages/SobreNosotros'));
const FunnelPBook = lazy(() => import('./src/pages/FunnelPBook'));
const FunnelPaginasWeb = lazy(() => import('./src/pages/FunnelPaginasWeb'));
const ContactanosPage = lazy(() => import('./src/pages/ContactanosPage'));

const RouteFallback: React.FC = () => (
  <div className="bg-black min-h-screen flex items-center justify-center">
    <div className="w-10 h-10 rounded-full border-2 border-neon-red border-t-transparent animate-spin" />
  </div>
);

import PoliticalBanner from './src/components/PoliticalBanner';
import WhatsAppFloat from './src/components/WhatsAppFloat';
import AsistenteFloat from './src/components/AsistenteFloat';
import AdminPanel from './src/components/academy/AdminPanel';
import AdminGate from './src/components/AdminGate';
import ClientGate from './src/components/ClientGate';
const AdminDashboard = lazy(() => import('./src/pages/AdminDashboard'));
const ContratoForm = lazy(() => import('./src/pages/ContratoForm'));
const ContratoDetalle = lazy(() => import('./src/pages/ContratoDetalle'));
const FirmaContrato = lazy(() => import('./src/pages/FirmaContrato'));
const AdminContactos = lazy(() => import('./src/pages/AdminContactos'));
const AdminServicios = lazy(() => import('./src/pages/AdminServicios'));
const AdminSettings = lazy(() => import('./src/pages/AdminSettings'));
const AdminCRM = lazy(() => import('./src/pages/AdminCRM'));
const AdminEmails = lazy(() => import('./src/pages/AdminEmails'));
const AdminInbox = lazy(() => import('./src/pages/AdminInbox'));
const AdminLayout = lazy(() => import('./src/components/admin/AdminLayout'));
const WhatsAppInboxPage = lazy(() => import('./src/pages/WhatsAppInboxPage'));
const PortafolioPage = lazy(() => import('./src/pages/PortafolioPage'));
const PSystemPage = lazy(() => import('./src/pages/PSystemPage'));
const PUrbanLanding = lazy(() => import('./src/pages/PUrbanLanding'));
const PortalPage = lazy(() => import('./src/pages/PortalPage'));
const PagoPage = lazy(() => import('./src/pages/PagoPage'));
// Dodu routes
const DoduLanding = lazy(() => import('./src/pages/dodo/index'));
const DoduSolicitar = lazy(() => import('./src/pages/dodo/Solicitar'));
const DoduPanel = lazy(() => import('./src/pages/dodo/Panel'));
const DoduAdmin = lazy(() => import('./src/pages/dodo/Admin'));
import VisitCounter from './src/components/ui/VisitCounter';
import Seo from './src/seo/Seo';
import { faq, graph, organization, person, website } from './src/seo/schema';
import { META_ESTATICAS } from './src/seo/meta';

const HomePage: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white font-spartan overflow-hidden cursor-none selection:bg-white selection:text-white relative">
      <Seo
        title={META_ESTATICAS['/'].title}
        description={META_ESTATICAS['/'].description}
        path="/"
        keywords="agencia marketing digital Colombia, agencia SEO Bogotá, desarrollo web Colombia, branding, páginas web, tienda online, software a medida"
        jsonLd={graph(
          organization(),
          website(),
          person(),
          faq([
            {
              q: '¿Qué es Plago Corporation?',
              a: 'Plago Corporation es una agencia creativa colombiana especializada en marketing digital, branding, desarrollo de software y soluciones tecnológicas. Opera desde 2020 y ha entregado más de 30 proyectos entre productos propios y clientes corporativos.',
            },
            {
              q: '¿En qué ciudades de Colombia trabaja Plago Corporation?',
              a: 'Atendemos clientes en Bogotá, Medellín, Cali, Barranquilla, Cartagena, Bucaramanga, Pereira, Manizales, Cúcuta, Santa Marta, Villavicencio y el resto del país. El trabajo es remoto con reuniones periódicas y sesiones presenciales cuando el proyecto lo requiere.',
            },
            {
              q: '¿Qué servicios ofrece Plago Corporation?',
              a: 'Marketing digital, desarrollo web, desarrollo de aplicaciones móviles, branding e identidad, tiendas online, software a medida, campañas en Google Ads y Meta Ads, y posicionamiento SEO local.',
            },
            {
              q: '¿Qué es Plago Academy?',
              a: 'Plago Academy es la plataforma educativa gratuita de Plago Corporation, con cursos autogestionados de 18 horas sobre inteligencia artificial aplicada para emprendedores y oficinistas, con lecciones, quizzes, examen final y certificado.',
            },
            {
              q: '¿Quién es David Jaimes?',
              a: 'David Jaimes es el CEO y fundador de Plago Corporation, creador de Plago Academy y candidato a Edil de la JAL de Fontibón con el movimiento #SinLímites.',
            },
          ])
        )}
      />
      <PlagoIntro />
      <MagneticCursor />
      <NoiseOverlay />
      <ScrollProgress />
      <Navbar />
          {/* ═══════════ EMBUDO DE VENTAS ═══════════ */}
          {/* 1. HOOK → 2. PRUEBA → 3. PRODUCTOS → 4. CONFIANZA → 5. SERVICIOS → 6. DIFERENCIA → 7. FAQ → 8. ACCIÓN */}
          <main style={{ minHeight: '100vh' }}>
            <Hero />
            <ResultadosSection />
            <Portfolio />
            <TestimoniosSection />
            <Services />
            <WhyUs />
            <FAQSection />
            <AsistenteSection />
            <ContactForm />
          </main>
          <VisitCounter />
          <Footer />
          <WhatsAppFloat />
          <AsistenteFloat />
    </div>
  );
};

const AdminRoute: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  return <AdminPanel courseId={courseId || ''} />;
};

const AdminSection: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AdminLayout>{children}</AdminLayout>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/academy/curso/:courseId" element={<CourseDetail />} />
            <Route path="/academy/curso/:courseId/aprender" element={<CourseLearn />} />
            <Route path="/academy/curso/:courseId/aprender/:lessonId" element={<CourseLearn />} />
            <Route path="/academy/banco" element={<BancoConocimiento />} />
            <Route path="/academy/admin/:courseId" element={<AdminRoute />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/servicios/:servicio" element={<ServicioPage />} />
            <Route path="/servicios/:servicio/:ciudad" element={<ServicioCiudad />} />
            <Route path="/trayectoria" element={<Trayectoria />} />
            <Route path="/combos" element={<Combos />} />
            <Route path="/sobre-nosotros" element={<SobreNosotros />} />
            <Route path="/pbook" element={<FunnelPBook />} />
            <Route path="/paginas-web" element={<FunnelPaginasWeb />} />
            <Route path="/contactanos" element={<ContactanosPage />} />
            <Route path="/portafolio" element={<PortafolioPage />} />
            <Route path="/portal" element={<ClientGate><PortalPage /></ClientGate>} />
            <Route path="/portal/pagar" element={<ClientGate><PagoPage /></ClientGate>} />
            <Route path="/portal/pagar/:cuotaIndex" element={<ClientGate><PagoPage /></ClientGate>} />
            <Route path="/admin" element={<AdminGate><AdminSection><AdminDashboard /></AdminSection></AdminGate>} />
            <Route path="/admin/contrato/nuevo" element={<AdminGate><AdminSection><ContratoForm /></AdminSection></AdminGate>} />
            <Route path="/admin/contrato/:id" element={<AdminGate><AdminSection><ContratoDetalle /></AdminSection></AdminGate>} />
            <Route path="/admin/contrato/:id/editar" element={<AdminGate><AdminSection><ContratoForm /></AdminSection></AdminGate>} />
            <Route path="/admin/contactos" element={<AdminGate><AdminSection><AdminContactos /></AdminSection></AdminGate>} />
            <Route path="/admin/servicios" element={<AdminGate><AdminSection><AdminServicios /></AdminSection></AdminGate>} />
            <Route path="/admin/settings" element={<AdminGate><AdminSection><AdminSettings /></AdminSection></AdminGate>} />
            <Route path="/admin/crm" element={<AdminGate><AdminSection><AdminCRM /></AdminSection></AdminGate>} />
            <Route path="/admin/emails" element={<AdminGate><AdminSection><AdminEmails /></AdminSection></AdminGate>} />
            <Route path="/admin/inbox" element={<AdminGate><AdminSection><AdminInbox /></AdminSection></AdminGate>} />
            <Route path="/whatsapp" element={<AdminGate><WhatsAppInboxPage /></AdminGate>} />
            <Route path="/firma/:id" element={<FirmaContrato />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogArticle />} />
            <Route path="/p-urban" element={<PUrbanLanding />} />
            <Route path="/dodu" element={<DoduLanding />} />
            <Route path="/dodu/solicitar" element={<DoduSolicitar />} />
            <Route path="/dodu/panel" element={<DoduPanel />} />
            <Route path="/dodu/admin" element={<AdminGate><DoduAdmin /></AdminGate>} />
            <Route path="/:slug" element={<PSystemPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
  );
};

export default App;