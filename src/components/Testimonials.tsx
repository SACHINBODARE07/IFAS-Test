import { Star } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.png";
import testimonial2 from "@/assets/testimonial-2.png";
import testimonial3 from "@/assets/testimonial-3.png";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ananya S.",
      role: "CSIR NET Qualified",
      image: testimonial1,
      quote: "I cracked the CSIR NET exam on my first attempt, thanks to the structured guidance from IFAS. The live classes with doubt-solving sessions helped me understand complex topics with ease. Highly recommended!",
      rating: 5,
    },
    {
      name: "Ravi K.",
      role: "IIT JAM Ranker",
      image: testimonial2,
      quote: "IFAS provided me with all the tools I needed to succeed. The recorded lectures allowed me to study at my own pace, and the study materials were comprehensive and well-organized.",
      rating: 5,
    },
    {
      name: "Neha R.",
      role: "UGC NET Qualified",
      image: testimonial3,
      quote: "The learning experience at IFAS was exceptional. I was able to clarify all my doubts through live classes, and the practice tests helped me improve my performance significantly.",
      rating: 5,
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Testimonials
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            What our students say about us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 lg:p-8 shadow-sm border border-border hover:shadow-xl transition-all duration-300"
            >
              {/* Profile */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                </div>
              </div>

              {/* Quote */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
