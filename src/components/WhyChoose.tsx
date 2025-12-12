import { Users, BookOpen, Video, Monitor, IndianRupee } from "lucide-react";

const WhyChoose = () => {
  const features = [
    {
      icon: Users,
      title: "Expert Instructors",
      description: "Learn from highly qualified and experienced teachers",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: BookOpen,
      title: "Study Material",
      description: "Comprehensive study material and detailed notes for all exams",
      color: "bg-orange/10 text-orange",
    },
    {
      icon: Video,
      title: "Live Classes",
      description: "Interactive live classes with real-time doubt solving sessions",
      color: "bg-green-success/10 text-green-success",
    },
    {
      icon: Monitor,
      title: "Flexible Learning",
      description: "Learn anytime, anywhere at your own pace and convenience",
      color: "bg-purple/10 text-purple",
    },
    {
      icon: IndianRupee,
      title: "Affordable Pricing",
      description: "Quality education at pocket-friendly prices for everyone",
      color: "bg-teal/10 text-teal",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="text-primary">IFAS</span> Online?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            50,000+ Unique online Courses for all exams
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
