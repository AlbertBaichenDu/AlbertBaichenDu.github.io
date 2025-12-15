import { Publication, Project, NewsItem, ProfileConfig, Resource } from '../types';

const BASE_PATH = './content';

export const loadProfile = async (): Promise<ProfileConfig> => {
  const response = await fetch(`${BASE_PATH}/profile.json`);
  return response.json();
};

export const loadBio = async (): Promise<string> => {
  const response = await fetch(`${BASE_PATH}/bio.md`);
  return response.text();
};

export const loadPublications = async (): Promise<Publication[]> => {
  const response = await fetch(`${BASE_PATH}/publications.json`);
  return response.json();
};

export const loadProjects = async (): Promise<Project[]> => {
  const response = await fetch(`${BASE_PATH}/research.json`);
  return response.json();
};

export const loadResources = async (): Promise<Resource[]> => {
  const response = await fetch(`${BASE_PATH}/resources.json`);
  return response.json();
};

export const loadNews = async (): Promise<NewsItem[]> => {
  const response = await fetch(`${BASE_PATH}/news.json`);
  return response.json();
};

export const loadBlogPost = async (filename: string): Promise<string> => {
  const response = await fetch(`${BASE_PATH}/posts/${filename}`);
  if (!response.ok) throw new Error("Post not found");
  return response.text();
};

export const loadProjectPost = async (filename: string): Promise<string> => {
  const response = await fetch(`${BASE_PATH}/projects/${filename}`);
  if (!response.ok) throw new Error("Project post not found");
  return response.text();
};

export const loadResourcePost = async (filename: string): Promise<string> => {
  const response = await fetch(`${BASE_PATH}/resources/${filename}`);
  if (!response.ok) throw new Error("Resource post not found");
  return response.text();
};