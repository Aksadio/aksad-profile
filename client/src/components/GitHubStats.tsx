import { useEffect, useState } from 'react';
import { Github, TrendingUp, Code2 } from 'lucide-react';

interface GitHubUser {
  login: string;
  name: string;
  bio: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string;
  blog: string;
  twitter_username: string;
  company: string;
}

interface Repository {
  name: string;
  language: string;
  stargazers_count: number;
  description: string;
}

interface LanguageStats {
  [key: string]: number;
}

export default function GitHubStats() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [languages, setLanguages] = useState<LanguageStats>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch user profile
        const userResponse = await fetch('https://api.github.com/users/Aksadio');
        if (!userResponse.ok) {
          throw new Error('Failed to fetch GitHub profile');
        }
        const userData = await userResponse.json();
        setUser(userData);

        // Fetch repositories to get language stats
        const reposResponse = await fetch(
          `https://api.github.com/users/Aksadio/repos?per_page=100&sort=stars`
        );
        if (!reposResponse.ok) {
          throw new Error('Failed to fetch repositories');
        }
        const repos: Repository[] = await reposResponse.json();

        // Calculate language statistics
        const langStats: LanguageStats = {};
        repos.forEach((repo) => {
          if (repo.language) {
            langStats[repo.language] = (langStats[repo.language] || 0) + 1;
          }
        });

        setLanguages(langStats);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load GitHub data';
        setError(errorMessage);
        console.error('Error fetching GitHub data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  if (loading) {
    return (
      <section id="github-stats" className="relative py-20 md:py-32 overflow-hidden">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-center py-12">
            <div className="animate-pulse text-foreground/60">Loading GitHub profile...</div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !user) {
    return null;
  }

  // Sort languages by count
  const sortedLanguages = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8);

  const totalRepos = Object.values(languages).reduce((a, b) => a + b, 0);

  return (
    <section id="github-stats" className="relative py-20 md:py-32 bg-gradient-to-b from-card/20 to-background">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-3">
            <Github className="text-accent" size={40} />
            GitHub Profile
          </h2>
          <p className="text-lg text-foreground/70">
            Live updates from my GitHub activity and contributions.
          </p>
        </div>

        {/* GitHub Profile Card */}
        <div className="glass rounded-lg p-8 md:p-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Profile Info */}
            <div className="md:col-span-2">
              <div className="flex gap-6 mb-6">
                <img
                  src={user.avatar_url}
                  alt={user.name}
                  className="w-24 h-24 rounded-full border-2 border-accent"
                />
                <div>
                  <h3 className="text-2xl font-bold mb-2">{user.name || user.login}</h3>
                  <p className="text-accent mb-3">@{user.login}</p>
                  {user.bio && <p className="text-foreground/70 mb-4">{user.bio}</p>}
                  <div className="flex flex-wrap gap-4 text-sm text-foreground/60">
                    {user.location && <span>📍 {user.location}</span>}
                    {user.company && <span>🏢 {user.company}</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card/50 rounded-lg p-4 text-center hover:bg-card/80 transition-smooth">
                <div className="text-2xl font-bold text-accent mb-1">{user.public_repos}</div>
                <p className="text-sm text-foreground/60">Repositories</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 text-center hover:bg-card/80 transition-smooth">
                <div className="text-2xl font-bold text-accent mb-1">{user.followers}</div>
                <p className="text-sm text-foreground/60">Followers</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 text-center hover:bg-card/80 transition-smooth">
                <div className="text-2xl font-bold text-accent mb-1">{user.following}</div>
                <p className="text-sm text-foreground/60">Following</p>
              </div>
              <a
                href={`https://github.com/${user.login}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card/50 rounded-lg p-4 text-center hover:bg-accent/10 transition-smooth"
              >
                <p className="text-accent hover:text-accent/80 transition-smooth font-medium text-sm">
                  View Profile →
                </p>
              </a>
            </div>
          </div>
        </div>

        {/* Most Used Languages */}
        <div className="glass rounded-lg p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <Code2 className="text-accent" size={32} />
            <h3 className="text-2xl font-bold">Most Used Languages</h3>
          </div>

          {sortedLanguages.length > 0 ? (
            <div className="space-y-6">
              {sortedLanguages.map(([language, count]) => {
                const percentage = (count / totalRepos) * 100;
                return (
                  <div key={language} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-accent" />
                        {language}
                      </span>
                      <span className="text-sm text-foreground/60">
                        {count} repo{count !== 1 ? 's' : ''} ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-2 bg-card rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-accent/60 rounded-full transition-all duration-1000"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-foreground/60">No language data available</p>
          )}
        </div>

        {/* Contribution Stats */}
        <div className="mt-12 glass rounded-lg p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="text-accent" size={32} />
            <h3 className="text-2xl font-bold">Contribution Insights</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card/50 rounded-lg p-6">
              <h4 className="font-semibold mb-4 text-accent">Repository Breakdown</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Total Repositories</span>
                  <span className="font-bold text-accent text-lg">{user.public_repos}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Languages Used</span>
                  <span className="font-bold text-accent text-lg">{sortedLanguages.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Repositories with Language</span>
                  <span className="font-bold text-accent text-lg">{totalRepos}</span>
                </div>
              </div>
            </div>

            <div className="bg-card/50 rounded-lg p-6">
              <h4 className="font-semibold mb-4 text-accent">Quick Links</h4>
              <div className="space-y-3">
                <a
                  href={`https://github.com/${user.login}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-accent hover:text-accent/80 transition-smooth"
                >
                  → View all repositories
                </a>
                <a
                  href={`https://github.com/${user.login}?tab=stars`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-accent hover:text-accent/80 transition-smooth"
                >
                  → Starred repositories
                </a>
                <a
                  href={`https://github.com/${user.login}?tab=followers`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-accent hover:text-accent/80 transition-smooth"
                >
                  → View followers
                </a>
              </div>
            </div>
          </div>

          {/* Contribution Graph Link */}
          <div className="mt-8 p-6 bg-accent/10 rounded-lg border border-accent/30">
            <p className="text-foreground/80 mb-4">
              📊 View my complete contribution graph and activity on GitHub to see my latest commits and contributions in real-time.
            </p>
            <a
              href={`https://github.com/${user.login}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-smooth font-medium"
            >
              View Full GitHub Profile →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
