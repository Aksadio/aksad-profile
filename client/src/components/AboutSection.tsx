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
    title: 'CS50x',
    organization: 'edX & IBM',
    period: '2026 - Present',
    description: 'Pursuing a degree in Computer Science with focus on Python dev. and web dev.',
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    id: '2',
    type: 'experience',
    title: 'Prompt Engineering',
    organization: 'Self-Employed',
    period: '2026 - Present',
    description: 'Architecting smart web solutions using foundational programming and prompt engineering. Specializing in AI-driven full-stack workflows.',
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    id: '3',
    type: 'experience',
    title: 'Python dev.',
    organization: 'W3',
    period: '2026 - Present',
    description: 'Building intelligent web applications using Python, advanced prompt engineering, and automated workflows. Specializing in AI-driven solutions.',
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
            Developer and creator focused on building high-performance, AI-driven digital solutions. Leveraging foundational computer science principles via CS50x, with expertise in prompt engineering, automated AI workflows, and building modern applications. Dedicated to continuous growth and mastering next-gen web technologies. Based in Chattogram, Bangladesh.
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
