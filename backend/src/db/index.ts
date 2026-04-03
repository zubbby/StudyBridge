import { v4 as uuidv4 } from 'uuid';
import {
  BlogPost,
  Testimonial,
  University,
  ProcessStep,
  TeamMember,
} from '../types';

// In-memory data store (replace with database in production)
class DataStore {
  private blogPosts: BlogPost[] = [];
  private testimonials: Testimonial[] = [];
  private universities: University[] = [];
  private processSteps: ProcessStep[] = [];
  private teamMembers: TeamMember[] = [];

  // Blog Posts
  getAllBlogPosts(): BlogPost[] {
    return this.blogPosts.filter(post => post.isPublished).sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  getBlogPostBySlug(slug: string): BlogPost | undefined {
    return this.blogPosts.find(post => post.slug === slug && post.isPublished);
  }

  getBlogPostsByCategory(category: string): BlogPost[] {
    if (category === 'all') return this.getAllBlogPosts();
    return this.blogPosts.filter(
      post => post.category === category && post.isPublished
    ).sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  createBlogPost(post: Omit<BlogPost, 'id'>): BlogPost {
    const newPost: BlogPost = { ...post, id: uuidv4() };
    this.blogPosts.push(newPost);
    return newPost;
  }

  updateBlogPost(id: string, updates: Partial<BlogPost>): BlogPost | undefined {
    const index = this.blogPosts.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    this.blogPosts[index] = { ...this.blogPosts[index], ...updates };
    return this.blogPosts[index];
  }

  deleteBlogPost(id: string): boolean {
    const index = this.blogPosts.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.blogPosts.splice(index, 1);
    return true;
  }

  // Testimonials
  getAllTestimonials(): Testimonial[] {
    return this.testimonials.filter(t => t.isActive);
  }

  createTestimonial(testimonial: Omit<Testimonial, 'id'>): Testimonial {
    const newTestimonial: Testimonial = { ...testimonial, id: uuidv4() };
    this.testimonials.push(newTestimonial);
    return newTestimonial;
  }

  updateTestimonial(id: string, updates: Partial<Testimonial>): Testimonial | undefined {
    const index = this.testimonials.findIndex(t => t.id === id);
    if (index === -1) return undefined;
    this.testimonials[index] = { ...this.testimonials[index], ...updates };
    return this.testimonials[index];
  }

  deleteTestimonial(id: string): boolean {
    const index = this.testimonials.findIndex(t => t.id === id);
    if (index === -1) return false;
    this.testimonials.splice(index, 1);
    return true;
  }

  // Universities
  getAllUniversities(): University[] {
    return this.universities.filter(u => u.isActive);
  }

  getPartnerUniversities(): University[] {
    return this.universities.filter(u => u.isPartner && u.isActive);
  }

  createUniversity(uni: Omit<University, 'id'>): University {
    const newUni: University = { ...uni, id: uuidv4() };
    this.universities.push(newUni);
    return newUni;
  }

  updateUniversity(id: string, updates: Partial<University>): University | undefined {
    const index = this.universities.findIndex(u => u.id === id);
    if (index === -1) return undefined;
    this.universities[index] = { ...this.universities[index], ...updates };
    return this.universities[index];
  }

  deleteUniversity(id: string): boolean {
    const index = this.universities.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.universities.splice(index, 1);
    return true;
  }

  // Process Steps
  getAllProcessSteps(): ProcessStep[] {
    return this.processSteps.filter(s => s.isActive).sort((a, b) => a.step - b.step);
  }

  createProcessStep(step: Omit<ProcessStep, 'id'>): ProcessStep {
    const newStep: ProcessStep = { ...step, id: uuidv4() };
    this.processSteps.push(newStep);
    return newStep;
  }

  updateProcessStep(id: string, updates: Partial<ProcessStep>): ProcessStep | undefined {
    const index = this.processSteps.findIndex(s => s.id === id);
    if (index === -1) return undefined;
    this.processSteps[index] = { ...this.processSteps[index], ...updates };
    return this.processSteps[index];
  }

  deleteProcessStep(id: string): boolean {
    const index = this.processSteps.findIndex(s => s.id === id);
    if (index === -1) return false;
    this.processSteps.splice(index, 1);
    return true;
  }

  // Team Members
  getAllTeamMembers(): TeamMember[] {
    return this.teamMembers.filter(m => m.isActive).sort((a, b) => a.order - b.order);
  }

  createTeamMember(member: Omit<TeamMember, 'id'>): TeamMember {
    const newMember: TeamMember = { ...member, id: uuidv4() };
    this.teamMembers.push(newMember);
    return newMember;
  }

  updateTeamMember(id: string, updates: Partial<TeamMember>): TeamMember | undefined {
    const index = this.teamMembers.findIndex(m => m.id === id);
    if (index === -1) return undefined;
    this.teamMembers[index] = { ...this.teamMembers[index], ...updates };
    return this.teamMembers[index];
  }

  deleteTeamMember(id: string): boolean {
    const index = this.teamMembers.findIndex(m => m.id === id);
    if (index === -1) return false;
    this.teamMembers.splice(index, 1);
    return true;
  }

  // Seed data
  seed(data: {
    blogPosts?: BlogPost[];
    testimonials?: Testimonial[];
    universities?: University[];
    processSteps?: ProcessStep[];
    teamMembers?: TeamMember[];
  }): void {
    if (data.blogPosts) this.blogPosts = data.blogPosts;
    if (data.testimonials) this.testimonials = data.testimonials;
    if (data.universities) this.universities = data.universities;
    if (data.processSteps) this.processSteps = data.processSteps;
    if (data.teamMembers) this.teamMembers = data.teamMembers;
  }
}

export const db = new DataStore();
