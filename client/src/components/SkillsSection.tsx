import { useEffect, useState } from 'react';

interface Skill {
  name: string;
  category: string;
  level: number;
}

const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'Frontend', level: 90 },
  { name: 'TypeScript', category: 'Frontend', level: 85 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 90 },
  { name: 'JavaScript', category: 'Frontend', level: 95 },

  // Backend
  { name: 'Node.js', category: 'Backend', level: 85 },
  { name: 'Express', category: 'Backend', level: 85 },
  { name: 'tRPC', category: 'Backend', level: 80 },
  { name: 'SQL', category: 'Backend', level: 80 },

  // Tools & Others
  { name: 'Git', category: 'Tools', level: 90 },
  { name: 'REST APIs', category: 'Tools', level: 85 },
  { name: 'Web Performance', category: 'Tools', level: 80 },
  { name: 'Responsive Design', category: 'Tools', level: 95 },
];

const categories = ['Frontend', 'Backend', 'Tools'];

interface SkillBarProps {
  skill: Skill;
  delay: number;
}

function SkillBar({ skill, delay }: SkillBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-medium text-foreground">{skill.name}</span>
        <span className="text-sm text-foreground/60">{skill.level}%</span>
      </div>
      <div className="h-2 bg-card rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent/60 rounded-full transition-smooth"
          style={{
            width: isVisible ? `${skill.level}%` : '0%',
            transitionDuration: '1s',
            transitionDelay: '100ms',
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 md:py-32 bg-gradient-to-b from-background to-card/20">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Skills & Expertise</h2>
          <p className="text-lg text-foreground/70">
            A comprehensive overview of my technical skills and proficiencies across different domains.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => (
            <div
              key={category}
              className="group"
            >
              {/* Category card */}
              <div className="glass rounded-lg p-8 h-full hover:bg-card/80 transition-smooth">
                {/* Category title */}
                <h3 className="text-xl font-bold mb-8 text-accent">{category}</h3>

                {/* Skills in category */}
                <div className="space-y-6">
                  {skills
                    .filter(skill => skill.category === category)
                    .map((skill, index) => (
                      <SkillBar
                        key={skill.name}
                        skill={skill}
                        delay={categoryIndex * 200 + index * 100}
                      />
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Projects Completed', value: '8+' },
            { label: 'Years Experience', value: '1+' },
            { label: 'Technologies', value: '20+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <p className="text-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
