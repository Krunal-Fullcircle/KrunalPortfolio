import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { workExperience } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Work Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>
        <div className="space-y-8">
          {workExperience.map((job) => (
            <Card key={job.id} className="card-hover" data-testid={`card-experience-${job.id}`}>
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">{job.title}</h3>
                    <h4 className="text-xl text-primary font-medium mb-2">{job.company}</h4>
                    <p className="text-gray-600">{job.location}</p>
                  </div>
                  <div className="text-gray-500 mt-4 lg:mt-0">
                    <Badge 
                      variant={job.current ? "default" : "secondary"}
                      className={job.current ? "bg-accent text-white" : ""}
                    >
                      {job.duration}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="bg-blue-50 text-blue-800 border-blue-200">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  {job.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="text-accent mt-1 mr-3 h-4 w-4 flex-shrink-0" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
