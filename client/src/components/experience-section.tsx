import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle, Building, Calendar, MapPin } from "lucide-react";
import { workExperience } from "@/lib/data";
import { useEffect, useRef } from "react";

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    });

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item) => observer.observe(item));

    return () => {
      timelineItems.forEach((item) => observer.unobserve(item));
    };
  }, []);

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-[#333232]/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Work Experience</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        
        <div ref={timelineRef} className="timeline-line relative max-w-4xl mx-auto">
          {workExperience.map((job, index) => (
            <div 
              key={job.id} 
              className={`timeline-item relative mb-12 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}
              data-testid={`timeline-item-${job.id}`}
            >
              {/* Timeline Node */}
              <div className="absolute left-5 md:left-1/2 top-8 w-4 h-4 bg-[#f7b2ad] rounded-full border-4 border-black transform md:-translate-x-1/2 z-10"></div>
              
              {/* Timeline Card */}
              <Card className={`card-hover bg-[#333232] border-[#f7b2ad]/20 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                <CardHeader>
                  {/* Duration Badge */}
                  <div className="flex justify-between items-start mb-4">
                    <Badge 
                      variant={job.current ? "default" : "secondary"}
                      className={job.current ? "bg-[#f7b2ad] text-black font-semibold" : "bg-black text-[#f7b2ad] border border-[#f7b2ad]/30"}
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      {job.duration}
                    </Badge>
                  </div>
                  
                  {/* Job Details */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white mb-2">{job.title}</h3>
                    <div className="flex items-center text-[#f7b2ad] text-lg font-semibold">
                      <Building className="w-5 h-5 mr-2" />
                      {job.company}
                    </div>
                    <div className="flex items-center text-gray-300 font-medium">
                      <MapPin className="w-4 h-4 mr-2" />
                      {job.location}
                    </div>
                  </div>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="bg-[#f7b2ad]/10 text-white border-[#f7b2ad]/30 hover:bg-[#f7b2ad]/20 transition-colors">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 text-gray-300">
                    {job.responsibilities.map((responsibility, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="text-[#f7b2ad] mt-1 mr-3 h-5 w-5 flex-shrink-0" />
                        <span className="leading-relaxed">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
