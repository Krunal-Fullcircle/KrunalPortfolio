import { Linkedin, Github, Code, Trophy } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const socialLinks = [
    {
      href: personalInfo.linkedin,
      icon: Linkedin,
      testId: "link-linkedin-footer"
    },
    {
      href: personalInfo.github,
      icon: Github,
      testId: "link-github-footer"
    },
    {
      href: personalInfo.leetcode,
      icon: Code,
      testId: "link-leetcode-footer"
    },
    {
      href: personalInfo.codechef,
      icon: Trophy,
      testId: "link-codechef-footer"
    }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
            Krunal Pabari
          </div>
          <p className="text-gray-400 mb-6">
            Building the future with code, one project at a time.
          </p>
          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((link) => (
              <a
                key={link.testId}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                data-testid={link.testId}
              >
                <link.icon className="h-8 w-8" />
              </a>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400">
              © 2025 Krunal Pabari. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
