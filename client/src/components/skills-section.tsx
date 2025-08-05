import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Code, Layers, Database, Wrench } from "lucide-react";
import { skills } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-[#333232]/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Technical Skills</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Frameworks */}
          <Card className="card-hover bg-[#333232] border-[#f7b2ad]/20" data-testid="card-frameworks">
            <CardHeader className="text-center">
              <Layers className="h-12 w-12 text-[#f7b2ad] mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white">Frameworks</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((framework) => (
                  <Badge key={framework} variant="outline" className="bg-[#f7b2ad]/10 text-white border-[#f7b2ad]/30 hover:bg-[#f7b2ad]/20 transition-colors">
                    {framework}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Databases */}
          <Card className="card-hover bg-[#333232] border-[#f7b2ad]/20" data-testid="card-databases">
            <CardHeader className="text-center">
              <Database className="h-12 w-12 text-[#f7b2ad] mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white">Databases</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map((database) => (
                  <Badge key={database} variant="outline" className="bg-black/20 text-white border-white/20 hover:bg-black/30 transition-colors">
                    {database}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tools */}
          <Card className="card-hover bg-[#333232] border-[#f7b2ad]/20" data-testid="card-tools">
            <CardHeader className="text-center">
              <Wrench className="h-12 w-12 text-[#f7b2ad] mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white">Tools & Others</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((tool) => (
                  <Badge key={tool} variant="outline" className="bg-black/20 text-white border-white/20 hover:bg-black/30 transition-colors">
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
