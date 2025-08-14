import { Briefcase, Trophy, Users, GraduationCap, School, Award, Code2, Palette, Laptop, Building } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Experience & Education</h2>
          <p className="text-xl text-gray-600">My professional journey and academic background</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Professional Experience</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary"></div>
              
              {/* Experience Item */}
              <div className="relative pl-12 pb-8">
                <div className="absolute left-0 top-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Briefcase className="text-white h-4 w-4" />
                </div>
                <div className="bg-white rounded-lg shadow-md p-6" data-testid="experience-igap">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">Machine Learning Intern</h4>
                    <span className="text-sm text-gray-500">June 2024 - July 2024</span>
                  </div>
                  <p className="text-primary font-medium mb-3">iGAP Technologies</p>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <span className="text-primary mt-1 mr-2">▸</span>
                      Designed and developed ML model using Python and Flask, achieving 20% improvement in prediction accuracy
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mt-1 mr-2">▸</span>
                      Performed data preprocessing, feature engineering, and model training using real-world datasets
                    </li>
                  </ul>
                </div>
              </div>
              
              {/* Activity Item */}
              <div className="relative pl-12 pb-8">
                <div className="absolute left-0 top-0 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Trophy className="text-white h-4 w-4" />
                </div>
                <div className="bg-white rounded-lg shadow-md p-6" data-testid="experience-hackathon">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">National Hackathon Participant</h4>
                    <span className="text-sm text-gray-500">October 2024</span>
                  </div>
                  <p className="text-secondary font-medium mb-3">Sanjay Ghodawat Institute</p>
                  <p className="text-gray-600">
                    Participated in 36-hour national hackathon, developed ML model for predictive maintenance 
                    of industrial equipment, enhancing problem-solving and teamwork skills.
                  </p>
                </div>
              </div>
              
              {/* Leadership Role */}
              <div className="relative pl-12">
                <div className="absolute left-0 top-0 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Users className="text-white h-4 w-4" />
                </div>
                <div className="bg-white rounded-lg shadow-md p-6" data-testid="experience-media-coordinator">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">Media Coordinator</h4>
                    <span className="text-sm text-gray-500">2023 - 2024</span>
                  </div>
                  <p className="text-accent font-medium mb-3">Training & Placement, D.Y.Patil College</p>
                  <p className="text-gray-600">
                    Coordinated media activities for placement events and training programs, 
                    enhancing communication and organizational skills.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Education</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-secondary"></div>
              
              {/* B.Tech */}
              <div className="relative pl-12 pb-8">
                <div className="absolute left-0 top-0 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <GraduationCap className="text-white h-4 w-4" />
                </div>
                <div className="bg-white rounded-lg shadow-md p-6" data-testid="education-btech">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">B.Tech Computer Science Engineering</h4>
                    <span className="text-sm text-gray-500">2022 - 2026</span>
                  </div>
                  <p className="text-secondary font-medium mb-2">D.Y.Patil College of Engineering, Kolhapur</p>
                  <p className="text-gray-600 mb-3">CGPA: <span className="font-semibold">8.4/10.0</span></p>
                  <p className="text-gray-600">
                    Specializing in Computer Science with focus on software development, 
                    machine learning, and web technologies.
                  </p>
                </div>
              </div>
              
              {/* HSC */}
              <div className="relative pl-12 pb-8">
                <div className="absolute left-0 top-0 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <School className="text-white h-4 w-4" />
                </div>
                <div className="bg-white rounded-lg shadow-md p-6" data-testid="education-hsc">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">Intermediate (HSC)</h4>
                    <span className="text-sm text-gray-500">2020 - 2022</span>
                  </div>
                  <p className="text-accent font-medium mb-2">New College, Kolhapur</p>
                  <p className="text-gray-600">Percentage: <span className="font-semibold">67.33%</span></p>
                </div>
              </div>
              
              {/* SSC */}
              <div className="relative pl-12">
                <div className="absolute left-0 top-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Award className="text-white h-4 w-4" />
                </div>
                <div className="bg-white rounded-lg shadow-md p-6" data-testid="education-ssc">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">Matriculation (SSC)</h4>
                    <span className="text-sm text-gray-500">2019 - 2020</span>
                  </div>
                  <p className="text-primary font-medium mb-2">Maharashtra High School, Kolhapur</p>
                  <p className="text-gray-600">Percentage: <span className="font-semibold">90.60%</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Certifications */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow" data-testid="cert-java">
              <div className="flex items-center mb-3">
                <Code2 className="text-primary h-6 w-6 mr-3" />
                <h4 className="text-lg font-semibold text-gray-900">Data Structures in JAVA</h4>
              </div>
              <p className="text-gray-600">Fundamental JAVA programming concepts and basic data structures implementation</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow" data-testid="cert-html-css">
              <div className="flex items-center mb-3">
                <Palette className="text-secondary h-6 w-6 mr-3" />
                <h4 className="text-lg font-semibold text-gray-900">HTML and CSS Workshop</h4>
              </div>
              <p className="text-gray-600">Hands-on experience in building and styling responsive web pages</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow" data-testid="cert-programming">
              <div className="flex items-center mb-3">
                <Laptop className="text-accent h-6 w-6 mr-3" />
                <h4 className="text-lg font-semibold text-gray-900">Programming Foundations</h4>
              </div>
              <p className="text-gray-600">Core programming principles and problem-solving techniques</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow" data-testid="cert-job-simulation">
              <div className="flex items-center mb-3">
                <Building className="text-primary h-6 w-6 mr-3" />
                <h4 className="text-lg font-semibold text-gray-900">Technology Job Simulation</h4>
              </div>
              <p className="text-gray-600">Practical exposure to real-world technology tasks and problem-solving</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
