import { Calendar } from "lucide-react";
import blog1 from "@/assets/blog-1.png";
import blog2 from "@/assets/blog-2.png";
import blog3 from "@/assets/blog-3.png";

const LatestBlogs = () => {
  const blogs = [
    {
      image: blog1,
      category: "Exam Preparation",
      date: "Dec 10, 2024",
      title: "UGC NET Exam Pattern 2024: Paper 1 and 2 Marking Scheme and Key Information",
    },
    {
      image: blog2,
      category: "Application Guide",
      date: "Dec 8, 2024",
      title: "JEET Application Form 2025: Application Fee, Apply Online Link",
    },
    {
      image: blog3,
      category: "Notification",
      date: "Dec 5, 2024",
      title: "UGC NET 2025: Notification, Application Form, Exam Dates, Eligibility, Pattern & Syllabus",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Latest <span className="text-primary">Blogs</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogs.map((blog, index) => (
            <article
              key={index}
              className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {blog.category}
                  </span>
                  <span className="bg-background/90 text-foreground px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {blog.date}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {blog.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;
