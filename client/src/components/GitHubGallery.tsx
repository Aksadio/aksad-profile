import { useEffect, useState } from 'react';
import { Star, GitFork, ExternalLink, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Repository {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export default function GitHubGallery() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [filteredRepos, setFilteredRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'stars'>('recent');

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://api.github.com/users/Aksadio/repos?sort=updated&per_page=20');
        
        if (!response.ok) {
          if (response.status === 403) {
            throw new Error('GitHub API rate limit exceeded. Please try again later.');
          } else if (response.status === 404) {
            throw new Error('GitHub user not found.');
          } else {
            throw new Error(`GitHub API error: ${response.status}`);
          }
        }
        
        const data = await response.json();
        
        if (!Array.isArray(data)) {
          throw new Error('Invalid response format from GitHub API.');
        }
        
        const formattedRepos: Repository[] = data.map((repo: any) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description,
          url: repo.html_url,
          language: repo.language,
          stargazers_count: repo.stargazers_count,
          forks_count: repo.forks_count,
          updated_at: repo.updated_at,
        }));

        setRepos(formattedRepos);
        setFilteredRepos(formattedRepos);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch repositories';
        setError(errorMessage);
        console.error('Error fetching repositories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  // Filter and sort repos
  useEffect(() => {
    let filtered = repos;

    if (selectedLanguage) {
      filtered = filtered.filter(repo => repo.language === selectedLanguage);
    }

    if (sortBy === 'stars') {
      filtered = [...filtered].sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else {
      filtered = [...filtered].sort((a, b) => 
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );
    }

    setFilteredRepos(filtered);
  }, [repos, selectedLanguage, sortBy]);

  const languages = Array.from(new Set(repos.map(repo => repo.language).filter(Boolean))) as string[];

  const getLanguageColor = (language: string | null) => {
    const colors: Record<string, string> = {
      'JavaScript': 'bg-yellow-500/20 text-yellow-400',
      'TypeScript': 'bg-blue-500/20 text-blue-400',
      'Python': 'bg-green-500/20 text-green-400',
      'HTML': 'bg-orange-500/20 text-orange-400',
      'CSS': 'bg-pink-500/20 text-pink-400',
      'React': 'bg-cyan-500/20 text-cyan-400',
    };
    return colors[language || ''] || 'bg-accent/20 text-accent';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  return (
    <section id="projects" className="relative py-20 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-lg text-foreground/70">
            Explore my latest work on GitHub. These projects showcase my skills in full-stack development,
            modern web technologies, and creative problem-solving.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 space-y-4">
          {/* Sort buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSortBy('recent')}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
                sortBy === 'recent'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card text-foreground/70 hover:text-foreground'
              }`}
            >
              Most Recent
            </button>
            <button
              onClick={() => setSortBy('stars')}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
                sortBy === 'stars'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card text-foreground/70 hover:text-foreground'
              }`}
            >
              Most Stars
            </button>
          </div>

          {/* Language filter */}
          {languages.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedLanguage(null)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  selectedLanguage === null
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-card text-foreground/70 hover:text-foreground'
                }`}
              >
                All Languages
              </button>
              {languages.map(lang => (
                <button
                  key={lang}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                    selectedLanguage === lang
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-card text-foreground/70 hover:text-foreground'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Error state */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-6 text-center mb-8">
            <p className="text-destructive font-medium">{error}</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => window.location.reload()}
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-accent" size={32} />
          </div>
        )}

        {/* Repository grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRepos.map((repo, index) => (
              <div
                key={repo.id}
                className="group glass rounded-lg p-6 hover:bg-card/80 transition-smooth animate-in fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-accent group-hover:text-accent/80 transition-smooth flex-1">
                    {repo.name}
                  </h3>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 p-2 rounded-lg hover:bg-card transition-smooth"
                  >
                    <ExternalLink size={18} className="text-foreground/60 hover:text-accent" />
                  </a>
                </div>

                {/* Description */}
                {repo.description && (
                  <p className="text-sm text-foreground/70 mb-4 line-clamp-2">
                    {repo.description}
                  </p>
                )}

                {/* Language badge */}
                {repo.language && (
                  <div className="mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getLanguageColor(repo.language)}`}>
                      {repo.language}
                    </span>
                  </div>
                )}

                {/* Stats */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-sm text-foreground/60">
                    <Star size={16} />
                    {repo.stargazers_count}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-foreground/60">
                    <GitFork size={16} />
                    {repo.forks_count}
                  </div>
                  <div className="text-xs text-foreground/50 ml-auto">
                    {formatDate(repo.updated_at)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredRepos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-foreground/60 mb-4">No repositories found with the selected filters.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedLanguage(null);
                setSortBy('recent');
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* View all button */}
        {!loading && !error && (
          <div className="text-center mt-12">
            <a
              href="https://github.com/Aksadio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                View All Projects on GitHub
              </Button>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
