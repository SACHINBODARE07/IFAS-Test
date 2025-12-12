import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChoose from "@/components/WhyChoose";
import StatsSection from "@/components/StatsSection";
import FeaturedCourses from "@/components/FeaturedCourses";
import PlatformFeatures from "@/components/PlatformFeatures";
import Testimonials from "@/components/Testimonials";
import LatestBlogs from "@/components/LatestBlogs";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <WhyChoose />
        <StatsSection />
        <FeaturedCourses />
        <PlatformFeatures />
        <Testimonials />
        <LatestBlogs />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
