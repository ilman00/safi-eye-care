import Hero from "@/components/site/Hero";
import EyeExplorer from "@/components/site/eye/EyeExplorer";
import Treatments from "@/components/site/treatments/Treatments";
import TechnologySection from "@/components/site/technology/TechnologySection";
import PatientVideos from "@/components/site/videos/patientVideos";
import ReviewsSection from "@/components/site/reviews/reviewsSection";
import AppointmentSection from "@/components/site/AppointmentSection";



export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <EyeExplorer />
        <Treatments />
        <TechnologySection />
        <PatientVideos />
        <ReviewsSection />
        <AppointmentSection />
      </main>
    </>
  );
}