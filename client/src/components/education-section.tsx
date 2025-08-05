import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/lib/data";

export default function EducationSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#f7b2ad]/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#333232] mb-4">Education</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        <div className="space-y-8">
          {education.map((edu) => (
            <Card key={edu.id} className="card-hover" data-testid={`card-education-${edu.id}`}>
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-[#333232] mb-2">{edu.degree}</h3>
                    <h4 className="text-xl text-[#f7b2ad] font-semibold mb-2">{edu.field}</h4>
                    <p className="text-[#333232] mb-2 font-medium">{edu.institution}</p>
                    <p className="text-[#333232]/70">{edu.location}</p>
                  </div>
                  <div className="mt-4 lg:mt-0 text-left lg:text-right">
                    <div className="text-3xl font-bold text-[#f7b2ad] mb-2" data-testid={`text-cgpa-${edu.id}`}>
                      CGPA: {edu.cgpa}
                    </div>
                    <div className="text-[#333232]/70 font-medium">{edu.duration}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
