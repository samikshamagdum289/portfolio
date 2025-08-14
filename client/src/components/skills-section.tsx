import { useEffect, useRef } from "react";
import { Code, Globe, Wrench } from "lucide-react";

interface SkillBarProps {
  skill: string;
  percentage: number;
  color: string;
}

function SkillBar({ skill, percentage, color }: SkillBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && barRef.current) {
            barRef.current.style.width = `${percentage}%`;
          }
        });
      },
      { threshold: 0.5 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, [percentage]);

  return (
    <div className="skill-item" data-testid={`skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-700">{skill}</span>
        <span className="text-gray-500 text-sm">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          ref={barRef}
          className={`h-2 rounded-full transition-all duration-2000 ease-out ${color}`}
          style={{ width: "0%" }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Skills & Technologies</h2>
          <p className="text-xl text-gray-600">Technical skills and tools I work with</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Programming Languages */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <Code className="mx-auto text-4xl text-primary mb-4 h-12 w-12" />
              <h3 className="text-xl font-bold text-gray-900">Programming Languages</h3>
            </div>
            <div className="space-y-4">
              <SkillBar skill="Java" percentage={80} color="bg-primary" />
              <SkillBar skill="C" percentage={80} color="bg-primary" />
              <SkillBar skill="Python" percentage={70} color="bg-primary" />
            </div>
          </div>
          
          {/* Web Development */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <Globe className="mx-auto text-4xl text-secondary mb-4 h-12 w-12" />
              <h3 className="text-xl font-bold text-gray-900">Web Development</h3>
            </div>
            <div className="space-y-4">
              <SkillBar skill="HTML/CSS" percentage={90} color="bg-secondary" />
              <SkillBar skill="JavaScript" percentage={80} color="bg-secondary" />
              <SkillBar skill="Spring Boot" percentage={75} color="bg-secondary" />
              <SkillBar skill="Flask" percentage={70} color="bg-secondary" />
            </div>
          </div>
          
          {/* Tools & Technologies */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <Wrench className="mx-auto text-4xl text-accent mb-4 h-12 w-12" />
              <h3 className="text-xl font-bold text-gray-900">Tools & Database</h3>
            </div>
            <div className="space-y-4">
              <SkillBar skill="MySQL" percentage={85} color="bg-accent" />
              <SkillBar skill="GitHub" percentage={80} color="bg-accent" />
              <SkillBar skill="VS Code" percentage={85} color="bg-accent" />
              <SkillBar skill="Android Studio" percentage={70} color="bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
