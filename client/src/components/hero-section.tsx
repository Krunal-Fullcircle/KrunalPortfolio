import { Download, Mail, Linkedin, Github, Code, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/data";

export default function HeroSection() {
  const handleDownloadResume = () => {
    // Create a link to download the resume file
    const link = document.createElement('a');
    link.href = '/api/download-resume';
    link.download = 'Krunal_Pabari_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="pt-20 pb-16 gradient-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 text-center lg:text-left mb-10 lg:mb-0">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
              Krunal Bharatbhai <span className="text-[#f7b2ad]">Pabari</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100 animate-slide-up opacity-90">
              Software Engineer specializing in Full-Stack Development, GenAI, and Competitive Programming
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              <Button 
                size="lg" 
                className="coral-gradient text-[#333232] hover:bg-[#f5a3a1] font-semibold shadow-xl"
                onClick={() => window.open(`mailto:${personalInfo.email}`, '_blank')}
                data-testid="button-contact"
              >
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-[#f7b2ad] text-[#f7b2ad] hover:bg-[#f7b2ad] hover:text-[#333232] font-semibold shadow-xl"
                onClick={handleDownloadResume}
                data-testid="button-download-resume"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
            <div className="flex justify-center lg:justify-start space-x-6">
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#f7b2ad] transition-all duration-300 transform hover:scale-110"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-8 w-8" />
              </a>
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#f7b2ad] transition-all duration-300 transform hover:scale-110"
                data-testid="link-github"
              >
                <Github className="h-8 w-8" />
              </a>
              <a 
                href={personalInfo.leetcode} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#f7b2ad] transition-all duration-300 transform hover:scale-110"
                data-testid="link-leetcode"
              >
                <Code className="h-8 w-8" />
              </a>
              <a 
                href={personalInfo.codechef} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#f7b2ad] transition-all duration-300 transform hover:scale-110"
                data-testid="link-codechef"
              >
                <Trophy className="h-8 w-8" />
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative floating">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
                alt="Professional software engineer portrait" 
                className="w-80 h-80 object-cover rounded-full border-8 border-[#f7b2ad] shadow-2xl"
                data-testid="img-profile"
              />
              <div className="absolute -bottom-4 -right-4 coral-gradient text-[#333232] p-4 rounded-full shadow-xl">
                <Code className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
