import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-white to-[#f7b2ad]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#333232] mb-4">Featured Projects</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="card-hover overflow-hidden" data-testid={`card-project-${project.id}`}>
              <div className="relative">
                <img 
                  src={project.image} 
                  alt={`${project.title} project screenshot`} 
                  className="w-full h-48 object-cover"
                />
              </div>
              <CardHeader>
                <h3 className="text-xl font-bold mb-3 text-[#333232]">{project.title}</h3>
                <p className="text-[#333232]/80 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="bg-[#f7b2ad]/10 text-[#333232] border-[#f7b2ad]/30 text-xs hover:bg-[#f7b2ad]/20 transition-colors">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(project.sourceCode, '_blank')}
                    data-testid={`button-source-${project.id}`}
                    className="border-[#333232] text-[#333232] hover:bg-[#333232] hover:text-white transition-all"
                  >
                    <Github className="mr-1 h-4 w-4" />
                    Source Code
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(project.liveDemo, '_blank')}
                    data-testid={`button-demo-${project.id}`}
                    className="border-[#f7b2ad] text-[#f7b2ad] hover:bg-[#f7b2ad] hover:text-white transition-all"
                  >
                    <ExternalLink className="mr-1 h-4 w-4" />
                    Live Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
