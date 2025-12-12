import statsBg from "@/assets/stats-bg.png";

const StatsSection = () => {
  const stats = [
    { number: "100+", label: "Top Courses", description: "Industry-designed curriculum tailored to exam success" },
    { number: "10 M+", label: "Happy Learners", description: "Trusted by millions of aspirants across India" },
    { number: "507M+ Hrs", label: "Live Learning", description: "Real-time interaction with expert faculty" },
  ];

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={statsBg}
          alt="Learning environment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient opacity-90" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
            Why learn with our courses?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            A blend of live classes and recorded lectures designed to help you succeed, 
            with expert instructors and interactive study materials
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center text-primary-foreground"
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 text-accent">
                {stat.number}
              </div>
              <div className="text-xl lg:text-2xl font-semibold mb-3">
                {stat.label}
              </div>
              <p className="text-primary-foreground/70 text-sm max-w-xs mx-auto">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
