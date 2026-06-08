import { useState } from 'react';
import { Calendar, Briefcase, GraduationCap } from 'lucide-react';

interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: React.ReactNode;
}

const timelineItems: TimelineItem[] = [
  {
    id: '1',
    type: 'education',
    title: 'Computer Science',
    organization: 'University of Chittagong',
    period: '2022 - Present',
    description: 'Pursuing a degree in Computer Science with focus on software development and web technologies.',
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    id: '2',
    type: 'experience',
    title: 'Full Stack Developer',
    organization: 'Self-Employed',
    period: '2023 - Present',
    description: 'Building modern web applications using React, Node.js, and cloud technologies. Specializing in full-stack development.',
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    id: '3',
    type: 'experience',
    title: 'Frontend Developer',
    organization: 'Various Projects',
    period: '2022 - 2023',
    description: 'Developed responsive user interfaces and interactive web experiences using modern JavaScript frameworks.',
    icon: <Briefcase className="w-6 h-6" />,
  },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'all' | 'education' | 'experience'>('all');

  const filteredItems = activeTab === 'all' 
    ? timelineItems 
    : timelineItems.filter(item => item.type === activeTab);

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            I'm a passionate developer and creator based in Chittagong, Bangladesh. With a strong foundation in
            computer science and hands-on experience in full-stack development, I'm dedicated to building elegant,
            performant, and user-centric digital solutions. I believe in continuous learning and staying at the
            forefront of modern web technologies.
          </p>
        </div>

        {/* Timeline section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8">Journey</h3>

          {/* Filter tabs */}
          <div className="flex gap-4 mb-12">
            {['all', 'education', 'experience'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`px-6 py-2 rounded-lg font-medium transition-smooth ${
                  activeTab === tab
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-card text-foreground/70 hover:text-foreground'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Timeline items */}
          <div className="space-y-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative animate-in fade-in slide-in-from-left-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Timeline line */}
                {index < filteredItems.length - 1 && (
                  <div className="absolute left-6 top-16 w-0.5 h-24 bg-gradient-to-b from-accent to-accent/20" />
                )}

                {/* Timeline item */}
                <div className="flex gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-smooth">
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="bg-card/50 glass rounded-lg p-6 group-hover:bg-card/80 transition-smooth">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h4 className="text-lg font-bold">{item.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-foreground/60 mt-2 md:mt-0">
                          <Calendar size={16} />
                          {item.period}
                        </div>
                      </div>
                      <p className="text-accent font-medium mb-3">{item.organization}</p>
                      <p className="text-foreground/70">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
