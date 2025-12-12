import { CheckCircle, Play } from "lucide-react";
import heroStudent from "@/assets/hero-student.png";

const Hero = () => {
  const features = [
    "India's trusted online platform",
    "Study materials & live classes",
    "Expert instructors with years of experience",
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-light/30 to-transparent" />
      
      {/* Decorative circles */}
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-80px)] py-12 lg:py-20">
          {/* Content */}
          <div className="text-primary-foreground order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
              Achieve Success
              <br />
              with <span className="text-accent">India's No.1</span>
              <br />
              Online Exam
              <br />
              Institute
            </h1>
            
            <p className="text-primary-foreground/80 text-base lg:text-lg mb-8 max-w-lg">
              Join millions of students and crack the toughest entrance exams with our expert-led online courses.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="bg-primary-foreground text-primary px-8 py-3.5 rounded-full font-semibold hover:bg-primary-foreground/90 transition-all shadow-lg">
                Explore Courses
              </button>
              <button className="flex items-center justify-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-8 py-3.5 rounded-full font-semibold hover:bg-primary-foreground/10 transition-all">
                <Play className="w-5 h-5" />
                Start Learning for Free
              </button>
            </div>

            {/* Features card */}
            <div className="bg-background/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl max-w-md">
              <h3 className="text-foreground font-semibold mb-4">Reasons to Join</h3>
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-success flex-shrink-0" />
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-2xl transform scale-95" />
              <img
                src={heroStudent}
                alt="Student learning online with IFAS"
                className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl rounded-3xl shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
