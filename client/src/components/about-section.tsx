import profilePic from "@assets/ProfilePic_1755174957348.jpeg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A passionate Computer Science student with a strong foundation in programming and web development
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Career Objective</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Final-year B.Tech Computer Science student with a strong foundation in programming, web development, 
              and machine learning. Proficient in designing and deploying impactful tech solutions, with strong 
              problem-solving and communication skills. A quick learner, adaptable, and capable of thriving in 
              dynamic environments.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-primary/5 rounded-lg" data-testid="stat-cgpa">
                <div className="text-3xl font-bold text-primary mb-2">8.4</div>
                <div className="text-gray-600">CGPA</div>
              </div>
              <div className="text-center p-6 bg-secondary/5 rounded-lg" data-testid="stat-projects">
                <div className="text-3xl font-bold text-secondary mb-2">4+</div>
                <div className="text-gray-600">Projects</div>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src={profilePic}
              alt="Samiksha Magdum - Computer Science Student" 
              className="rounded-xl shadow-lg w-full h-auto object-cover object-top aspect-square"
              data-testid="img-about"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
