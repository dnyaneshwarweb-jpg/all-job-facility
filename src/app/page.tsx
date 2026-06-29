import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Services from "@/sections/Services";
import WhyChooseUs from "@/sections/WhyChooseUs";
import RegistrationProcess from "@/sections/RegistrationProcess";
import Terms from "@/sections/Terms";
import AgreementForm from "@/sections/AgreementForm";
import FAQ from "@/sections/FAQ";
import FloatingButtons from "@/components/FloatingButtons";
import Contact from "@/sections/Contact";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/sections/Footer";
import CandidateForm from "@/components/CandidateForm";
import PaymentSection from "@/components/PaymentSection";
import AIAssistant from "@/components/AIAssistant";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Header />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <RegistrationProcess />
      <Terms />
      <AIAssistant />
      <CandidateForm />
      <PaymentSection />
      <FAQ />
      <FloatingButtons />
      <Contact />
      <Footer />
    </main>
  );
}