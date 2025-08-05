import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Code, Layers, Database, Wrench } from "lucide-react";
import { skills } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Technical Skills</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Languages */}
          <Card className="card-hover" data-testid="card-languages">
            <CardHeader className="text-center">
              <Code className="h-12 w-12 text-primary mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-gray-800">Languages</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {skills.languages.map((language) => (
                  <div key={language.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">{language.name}</span>
                      <span className="text-gray-500 text-xs">{language.level}%</span>
                    </div>
                    <Progress value={language.level} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Frameworks */}
          <Card className="card-hover" data-testid="card-frameworks">
            <CardHeader className="text-center">
              <Layers className="h-12 w-12 text-secondary mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-gray-800">Frameworks</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((framework) => (
                  <Badge key={framework} variant="outline" className="bg-blue-50 text-blue-800 border-blue-200">
                    {framework}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Databases */}
          <Card className="card-hover" data-testid="card-databases">
            <CardHeader className="text-center">
              <Database className="h-12 w-12 text-accent mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-gray-800">Databases</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map((database) => (
                  <Badge key={database} variant="outline" className="bg-green-50 text-green-800 border-green-200">
                    {database}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tools */}
          <Card className="card-hover" data-testid="card-tools">
            <CardHeader className="text-center">
              <Wrench className="h-12 w-12 text-warning mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-gray-800">Tools & Others</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((tool) => (
                  <Badge key={tool} variant="outline" className="bg-yellow-50 text-yellow-800 border-yellow-200">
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
