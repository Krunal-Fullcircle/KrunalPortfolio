import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Code, Layers, Database, Wrench } from "lucide-react";
import { skills } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-[#f7b2ad]/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#333232] mb-4">Technical Skills</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Languages */}
          <Card className="card-hover bg-gradient-to-br from-white to-[#f7b2ad]/5" data-testid="card-languages">
            <CardHeader className="text-center">
              <Code className="h-12 w-12 text-[#333232] mx-auto mb-3" />
              <h3 className="text-xl font-bold text-[#333232]">Languages</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {skills.languages.map((language) => (
                  <div key={language.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[#333232] text-sm font-medium">{language.name}</span>
                      <span className="text-[#f7b2ad] text-xs font-semibold">{language.level}%</span>
                    </div>
                    <Progress value={language.level} className="h-3 bg-gray-100" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Frameworks */}
          <Card className="card-hover bg-gradient-to-br from-white to-[#f7b2ad]/5" data-testid="card-frameworks">
            <CardHeader className="text-center">
              <Layers className="h-12 w-12 text-[#f7b2ad] mx-auto mb-3" />
              <h3 className="text-xl font-bold text-[#333232]">Frameworks</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((framework) => (
                  <Badge key={framework} variant="outline" className="bg-[#f7b2ad]/10 text-[#333232] border-[#f7b2ad]/30 hover:bg-[#f7b2ad]/20 transition-colors">
                    {framework}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Databases */}
          <Card className="card-hover bg-gradient-to-br from-white to-[#f7b2ad]/5" data-testid="card-databases">
            <CardHeader className="text-center">
              <Database className="h-12 w-12 text-[#333232] mx-auto mb-3" />
              <h3 className="text-xl font-bold text-[#333232]">Databases</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map((database) => (
                  <Badge key={database} variant="outline" className="bg-[#333232]/5 text-[#333232] border-[#333232]/20 hover:bg-[#333232]/10 transition-colors">
                    {database}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tools */}
          <Card className="card-hover bg-gradient-to-br from-white to-[#f7b2ad]/5" data-testid="card-tools">
            <CardHeader className="text-center">
              <Wrench className="h-12 w-12 text-[#f7b2ad] mx-auto mb-3" />
              <h3 className="text-xl font-bold text-[#333232]">Tools & Others</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((tool) => (
                  <Badge key={tool} variant="outline" className="bg-[#f7b2ad]/10 text-[#333232] border-[#f7b2ad]/30 hover:bg-[#f7b2ad]/20 transition-colors">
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
