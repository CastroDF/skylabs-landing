import {
  Navbar,
  Footer,
  HeroClinical,
  StatsSection,
  PrimaryUseCase,
  HowItWorksClinical,
  ComplianceQuality,
  FAQClinical,
  FinalCTAClinical,
} from "@/components/marketing";
import { faqItems } from "@/lib/faq-data";
import {
  OrganizationJsonLd,
  WebSiteJsonLd,
  FAQPageJsonLd,
} from "@/components/seo/JsonLd";

const HomePage = () => {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <FAQPageJsonLd faqs={faqItems} />

      {/* Page Content */}
      <Navbar />
      <main>
        <HeroClinical />
        <StatsSection />
        <PrimaryUseCase />
        <HowItWorksClinical />
        <ComplianceQuality />
        <FAQClinical />
        <FinalCTAClinical />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
