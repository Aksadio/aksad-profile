import { useEffect, useState } from 'react';
import { Github, Users, BookOpen, GitFork } from 'lucide-react';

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

interface GitHubStats {
  totalContributions: number;
  longestStreak: number;
}

export default function GitHubStats() {
  const [user, setUser] = useState<GitHubUser | null>(null);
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
              <div className="bg-card/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent mb-1">{user.public_repos}</div>
                <p className="text-sm text-foreground/60">Repositories</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent mb-1">{user.followers}</div>
                <p className="text-sm text-foreground/60">Followers</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent mb-1">{user.following}</div>
                <p className="text-sm text-foreground/60">Following</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 text-center">
                <a
                  href={`https://github.com/${user.login}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-smooth font-medium"
                >
                  View Profile →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Contribution Graph */}
        <div className="glass rounded-lg p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-6">Contribution Graph</h3>
          <p className="text-foreground/70 mb-6">
            View my contribution activity on GitHub. This graph updates in real-time to show my latest commits and contributions.
          </p>

          {/* Embedded GitHub contribution graph */}
          <div className="bg-card/50 rounded-lg p-6 overflow-x-auto">
            <iframe
              src={`https://github.com/${user.login}`}
              title="GitHub Profile"
              className="w-full h-96 rounded-lg border border-border"
              style={{ pointerEvents: 'none' }}
            />
            <p className="text-center text-sm text-foreground/60 mt-4">
              <a
                href={`https://github.com/${user.login}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-smooth"
              >
                View full contribution graph on GitHub →
              </a>
            </p>
          </div>

          {/* Alternative: GitHub Streak Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card/50 rounded-lg p-6 text-center">
              <h4 className="font-semibold mb-4">GitHub Streak</h4>
              <img
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${user.login}&theme=dark`}
                alt="GitHub Streak"
                className="w-full rounded"
              />
            </div>
            <div className="bg-card/50 rounded-lg p-6 text-center">
              <h4 className="font-semibold mb-4">Most Used Languages</h4>
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${user.login}&layout=compact&theme=dark`}
                alt="Top Languages"
                className="w-full rounded"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
