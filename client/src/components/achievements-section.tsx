import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Code, Trophy, Award, GraduationCap, Star, ExternalLink } from "lucide-react";
import { achievements } from "@/lib/data";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-white to-[#f7b2ad]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#333232] mb-4">Achievements & Competitive Programming</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        
        {/* Coding Profile Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* LeetCode */}
          <Card className="bg-gradient-to-br from-[#f7b2ad]/10 to-[#f7b2ad]/20 card-hover border border-[#f7b2ad]/30" data-testid="card-leetcode">
            <CardHeader>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <Code className="h-12 w-12 text-[#333232] mr-4" />
                  <div>
                    <h3 className="text-2xl font-bold text-[#333232]">LeetCode</h3>
                    <p className="text-[#333232]/70">Problem Solving</p>
                  </div>
                </div>
                <a 
                  href="https://leetcode.com/krunal-pabari" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#f7b2ad] hover:text-[#333232] transition-colors"
                  data-testid="link-leetcode-profile"
                >
                  <ExternalLink className="h-6 w-6" />
                </a>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#333232] font-semibold">Max Rating</span>
                <span className="text-2xl font-bold text-[#f7b2ad]" data-testid="text-leetcode-rating">
                  {achievements.leetcode.maxRating}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#333232] font-semibold">Global Rank (Contest 143)</span>
                <span className="text-lg font-bold text-[#333232]" data-testid="text-leetcode-rank">
                  #{achievements.leetcode.contests[0].rank}
                </span>
              </div>
              <div className="bg-white rounded-xl p-4 border border-[#f7b2ad]/20">
                <div className="text-sm text-[#333232]/70 mb-2 font-medium">Contest Performance</div>
                <Progress value={85} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* CodeChef */}
          <Card className="bg-gradient-to-br from-[#333232]/10 to-[#333232]/20 card-hover border border-[#333232]/30" data-testid="card-codechef">
            <CardHeader>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <Trophy className="h-12 w-12 text-[#f7b2ad] mr-4" />
                  <div>
                    <h3 className="text-2xl font-bold text-[#333232]">CodeChef</h3>
                    <p className="text-[#333232]/70">Competitive Programming</p>
                  </div>
                </div>
                <a 
                  href="https://codechef.com/users/krunal_pabari" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#f7b2ad] hover:text-[#333232] transition-colors"
                  data-testid="link-codechef-profile"
                >
                  <ExternalLink className="h-6 w-6" />
                </a>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#333232] font-semibold">Rating</span>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-[#f7b2ad] mr-2" data-testid="text-codechef-rating">
                    {achievements.codechef.rating}
                  </span>
                  <Badge className="coral-gradient text-[#333232] font-semibold">
                    {achievements.codechef.stars}⭐
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                {achievements.codechef.contests.map((contest, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-sm text-[#333232]/70 font-medium">{contest.name}</span>
                    <span className="text-sm font-bold text-[#f7b2ad]">
                      Global Rank #{contest.rank}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Other Achievements */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-white to-[#f7b2ad]/10 text-center card-hover border border-[#f7b2ad]/20" data-testid="card-iste">
            <CardContent className="pt-6">
              <Award className="h-12 w-12 text-[#333232] mx-auto mb-4" />
              <h4 className="text-lg font-bold text-[#333232] mb-2">I.S.T.E. Competition</h4>
              <p className="text-[#333232]/70 font-medium">Secured top position in project competition</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-white to-[#f7b2ad]/10 text-center card-hover border border-[#f7b2ad]/20" data-testid="card-nptel">
            <CardContent className="pt-6">
              <GraduationCap className="h-12 w-12 text-[#f7b2ad] mx-auto mb-4" />
              <h4 className="text-lg font-bold text-[#333232] mb-2">NPTEL Course</h4>
              <p className="text-[#333232]/70 font-medium">A+ grade in Understanding Incubation and Entrepreneurship</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-white to-[#f7b2ad]/10 text-center card-hover border border-[#f7b2ad]/20" data-testid="card-academic">
            <CardContent className="pt-6">
              <Star className="h-12 w-12 text-[#333232] mx-auto mb-4" />
              <h4 className="text-lg font-bold text-[#333232] mb-2">Academic Excellence</h4>
              <p className="text-[#333232]/70 font-medium">CGPA: 9.05/10 in Computer Science Engineering</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
