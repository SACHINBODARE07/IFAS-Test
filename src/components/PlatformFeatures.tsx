import { CheckCircle } from "lucide-react";
import platformFeature from "@/assets/platform-feature.png";

const PlatformFeatures = () => {
  const features = [
    "Live learning and recorded lectures",
    "Intuitive study material",
    "Formulas & important notes",
    "Personalized learning paths",
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-primary rounded-full opacity-20 blur-xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent rounded-full opacity-20 blur-xl" />
            
            {/* Main image container */}
            <div className="relative bg-card rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-orange" />
                <div className="w-3 h-3 rounded-full bg-green-success" />
              </div>
              <img
                src={platformFeature}
                alt="IFAS Platform showing courses on laptop and tablet"
                className="w-full rounded-2xl"
              />
              
              {/* Floating badges */}
              <div className="absolute -bottom-4 left-6 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                Projects
              </div>
              <div className="absolute -bottom-4 left-28 bg-green-success text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg flex items-center gap-1">
                ✓ Courses
              </div>
            </div>
            
            {/* Pagination dots */}
            <div className="flex items-center gap-2 mt-6">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <div className="w-3 h-3 rounded-full bg-primary/30" />
              <div className="w-3 h-3 rounded-full bg-primary/30" />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Platform <span className="text-accent">Features</span> That
              <br />
              Empower Your Learning
            </h2>
            
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-success/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-green-success" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformFeatures;
