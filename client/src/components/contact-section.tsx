import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, Github, Code, Trophy, Download } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function ContactSection() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/api/download-resume';
    link.download = 'Krunal_Pabari_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "bg-primary"
    },
    {
      icon: Phone,
      title: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      color: "bg-secondary"
    },
    {
      icon: MapPin,
      title: "Location",
      value: `${personalInfo.location} (Remote Friendly)`,
      href: "#",
      color: "bg-accent"
    }
  ];

  const socialLinks = [
    {
      href: personalInfo.linkedin,
      icon: Linkedin,
      color: "bg-blue-600 hover:bg-blue-700",
      testId: "link-linkedin-contact"
    },
    {
      href: personalInfo.github,
      icon: Github,
      color: "bg-gray-800 hover:bg-gray-900",
      testId: "link-github-contact"
    },
    {
      href: personalInfo.leetcode,
      icon: Code,
      color: "bg-orange-500 hover:bg-orange-600",
      testId: "link-leetcode-contact"
    },
    {
      href: personalInfo.codechef,
      icon: Trophy,
      color: "bg-amber-500 hover:bg-amber-600",
      testId: "link-codechef-contact"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-white to-[#f7b2ad]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#333232] mb-4">Get In Touch</h2>
          <div className="w-24 h-1 gradient-bg mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-[#333232]/80 max-w-2xl mx-auto font-medium">
            I'm always open to discussing new opportunities, innovative projects, or just connecting with fellow developers!
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="space-y-6">
              {contactItems.map((item) => (
                <div key={item.title} className="flex items-center">
                  <div className={`w-12 h-12 ${item.color === 'bg-primary' ? 'bg-[#333232]' : item.color === 'bg-secondary' ? 'coral-gradient' : 'bg-[#f7b2ad]'} rounded-full flex items-center justify-center mr-4`}>
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#333232]">{item.title}</h4>
                    {item.href.startsWith('mailto:') || item.href.startsWith('tel:') ? (
                      <a 
                        href={item.href} 
                        className="text-[#333232]/70 hover:text-[#f7b2ad] transition-colors font-medium"
                        data-testid={`link-${item.title.toLowerCase()}`}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-[#333232]/70 font-medium">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <h4 className="text-lg font-bold text-[#333232] mb-4">Connect with me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.testId}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 ${
                      link.color.includes('blue') ? 'bg-[#333232] hover:bg-[#444343]' :
                      link.color.includes('gray') ? 'bg-[#333232] hover:bg-[#444343]' :
                      link.color.includes('orange') ? 'coral-gradient hover:bg-[#f5a3a1]' :
                      'coral-gradient hover:bg-[#f5a3a1]'
                    } rounded-full flex items-center justify-center text-white transition-all transform hover:scale-110`}
                    data-testid={link.testId}
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div className="mt-8">
              <Button 
                size="lg"
                className="gradient-bg text-white hover:opacity-90 transition-all transform hover:scale-105 font-semibold shadow-xl"
                onClick={handleDownloadResume}
                data-testid="button-download-resume-contact"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </div>
          </div>
          
          <div>
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional collaboration workspace with team members" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-collaboration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
