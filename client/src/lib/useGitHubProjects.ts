import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  topics: string[];
  language: string;
}

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
}

// Random images to use for projects that don't have images
const projectImages = [
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80"
];

export const useGitHubProjects = (username: string) => {
  const { data, isLoading, error } = useQuery<GitHubRepo[]>({
    queryKey: [`https://api.github.com/users/${username}/repos`],
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const formatRepos = (repos: GitHubRepo[]): Project[] => {
    if (!repos) return [];
    
    return repos
      .filter(repo => !repo.description?.includes("Gist clone"))
      .slice(0, 6)
      .map((repo, index) => {
        const technologies = [];
        if (repo.language) technologies.push(repo.language);
        if (repo.topics && repo.topics.length > 0) {
          technologies.push(...repo.topics.slice(0, 3));
        }
        
        return {
          title: repo.name
            .replace(/-/g, ' ')
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' '),
          description: repo.description || 'A project by Isaac Yakubu',
          image: projectImages[index % projectImages.length],
          technologies: technologies.length ? technologies : ['JavaScript', 'HTML', 'CSS'],
          githubUrl: repo.html_url,
          demoUrl: repo.homepage
        };
      });
  };

  const projects = data ? formatRepos(data) : [];

  return {
    projects,
    isLoading,
    error
  };
};
