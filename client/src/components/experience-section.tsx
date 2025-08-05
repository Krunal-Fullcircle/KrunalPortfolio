import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { workExperience } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-[#f7b2ad]/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#333232] mb-4">Work Experience</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        <div className="space-y-8">
          {workExperience.map((job) => (
            <Card key={job.id} className="card-hover" data-testid={`card-experience-${job.id}`}>
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#333232] mb-2">{job.title}</h3>
                    <h4 className="text-xl text-[#f7b2ad] font-semibold mb-2">{job.company}</h4>
                    <p className="text-[#333232]/70 font-medium">{job.location}</p>
                  </div>
                  <div className="text-gray-500 mt-4 lg:mt-0">
                    <Badge 
                      variant={job.current ? "default" : "secondary"}
                      className={job.current ? "coral-gradient text-[#333232] font-semibold" : "bg-[#333232] text-white"}
                    >
                      {job.duration}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="bg-[#f7b2ad]/10 text-[#333232] border-[#f7b2ad]/30 hover:bg-[#f7b2ad]/20 transition-colors">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-[#333232]/80">
                  {job.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="text-[#f7b2ad] mt-1 mr-3 h-5 w-5 flex-shrink-0" />
                      <span className="leading-relaxed">{responsibility}</span>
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
