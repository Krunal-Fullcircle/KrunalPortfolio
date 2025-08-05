export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-[#f7b2ad]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#333232] mb-4">About Me</h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern tech workspace with coding environment" 
              className="rounded-2xl shadow-2xl w-full h-auto border-4 border-[#f7b2ad]/20"
              data-testid="img-workspace"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-3xl font-bold mb-6 gradient-text">Computer Engineer & Full-Stack Developer</h3>
            <p className="text-[#333232]/80 leading-relaxed mb-6 text-lg">
              I'm a passionate software engineer currently working at FullCircle Technologies, a US-based startup, where I develop full-stack applications using cutting-edge technologies. With expertise in TypeScript, React, Node.js, and GenAI, I create scalable solutions that make a real impact.
            </p>
            <p className="text-[#333232]/80 leading-relaxed mb-8 text-lg">
              My journey in competitive programming has shaped my problem-solving skills, achieving a 4-star rating on CodeChef and maintaining strong performance on LeetCode. I'm passionate about leveraging technology to build innovative solutions.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-[#f7b2ad]/20 card-hover">
                <div className="text-3xl font-bold text-[#333232] mb-2" data-testid="text-experience-years">2+</div>
                <div className="text-[#f7b2ad] font-medium">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-[#f7b2ad]/20 card-hover">
                <div className="text-3xl font-bold text-[#333232] mb-2" data-testid="text-projects-count">15+</div>
                <div className="text-[#f7b2ad] font-medium">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
