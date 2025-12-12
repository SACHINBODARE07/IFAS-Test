import { Atom, GraduationCap, CheckSquare, FileText, Beaker } from "lucide-react";

const FeaturedCourses = () => {
  const courses = [
    {
      icon: Atom,
      name: "CSIR NET",
      students: "50 Students",
      color: "bg-primary",
      iconBg: "bg-primary/10",
    },
    {
      icon: GraduationCap,
      name: "UGC NET",
      students: "100 Students",
      color: "bg-pink",
      iconBg: "bg-pink/10",
    },
    {
      icon: CheckSquare,
      name: "CUET PG",
      students: "75 Students",
      color: "bg-green-success",
      iconBg: "bg-green-success/10",
    },
    {
      icon: FileText,
      name: "GAT B",
      students: "60 Students",
      color: "bg-orange",
      iconBg: "bg-orange/10",
    },
    {
      icon: Beaker,
      name: "SET",
      students: "120 Students",
      color: "bg-purple",
      iconBg: "bg-purple/10",
    },
    {
      icon: Atom,
      name: "IIT JAM",
      students: "450 Students",
      color: "bg-teal",
      iconBg: "bg-teal/10",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Featured <span className="text-accent">Courses</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our Range of Courses for Successful Exam Learning and Exam Success
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6 mb-10">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-300 cursor-pointer text-center"
            >
              <div className={`w-16 h-16 rounded-2xl ${course.iconBg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <course.icon className={`w-8 h-8`} style={{ color: `var(--${course.color.replace('bg-', '')})` }} />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{course.name}</h3>
              <p className="text-muted-foreground text-xs">{course.students}</p>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;
