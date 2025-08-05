export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern tech workspace with coding environment" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-workspace"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Computer Engineer & Full-Stack Developer</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              I'm a passionate software engineer currently working at FullCircle Technologies, a US-based startup, where I develop full-stack applications using cutting-edge technologies. With expertise in TypeScript, React, Node.js, and GenAI, I create scalable solutions that make a real impact.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              My journey in competitive programming has shaped my problem-solving skills, achieving a 4-star rating on CodeChef and maintaining strong performance on LeetCode. I'm passionate about leveraging technology to build innovative solutions.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary" data-testid="text-experience-years">2+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-secondary" data-testid="text-projects-count">15+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
