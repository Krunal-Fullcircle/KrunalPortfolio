import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/lib/data";

export default function EducationSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>
        <div className="space-y-8">
          {education.map((edu) => (
            <Card key={edu.id} className="card-hover" data-testid={`card-education-${edu.id}`}>
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">{edu.degree}</h3>
                    <h4 className="text-xl text-primary font-medium mb-2">{edu.field}</h4>
                    <p className="text-gray-600 mb-2">{edu.institution}</p>
                    <p className="text-gray-500">{edu.location}</p>
                  </div>
                  <div className="mt-4 lg:mt-0 text-left lg:text-right">
                    <div className="text-2xl font-bold text-accent mb-2" data-testid={`text-cgpa-${edu.id}`}>
                      CGPA: {edu.cgpa}
                    </div>
                    <div className="text-gray-500">{edu.duration}</div>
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
