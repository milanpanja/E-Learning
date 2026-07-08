import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly courses: Course[] = [
    { id: 1, title: 'React from the Ground Up', category: 'code', level: 'beginner', rating: 4.9, hours: 14, price: 49,
      description: "Build three real projects while learning components, hooks, and state — no boilerplate tutorials, just working software.",
      lessons: [ { title: 'Setting up your first component', duration: '32 min' }, { title: 'Props, state & the render cycle', duration: '41 min' }, { title: 'Handling forms and events', duration: '28 min' }, { title: 'Fetching and displaying data', duration: '36 min' } ] },
    { id: 2, title: 'SQL for Actual Humans', category: 'data', level: 'beginner', rating: 4.8, hours: 8, price: 29,
      description: "Stop copy-pasting queries you don't understand. Learn joins, aggregates, and window functions through real messy datasets.",
      lessons: [ { title: 'SELECT, WHERE, and thinking in tables', duration: '25 min' }, { title: 'Joins without the confusion', duration: '34 min' }, { title: 'GROUP BY and aggregate functions', duration: '29 min' }, { title: 'Window functions, finally explained', duration: '38 min' } ] },
    { id: 3, title: 'Product Design Systems', category: 'design', level: 'intermediate', rating: 4.7, hours: 11, price: 59,
      description: "Design and ship a token-based design system used by a real product team, from color scales to component documentation.",
      lessons: [ { title: 'Why design systems fail', duration: '22 min' }, { title: 'Building a token architecture', duration: '44 min' }, { title: 'Component states & variants', duration: '40 min' }, { title: 'Documenting for engineers', duration: '30 min' } ] },
    { id: 4, title: 'Growth Strategy for Startups', category: 'biz', level: 'intermediate', rating: 4.6, hours: 9, price: 39,
      description: "A practical framework for finding your first repeatable growth channel, with case studies from five early-stage startups.",
      lessons: [ { title: 'Finding product-market signal', duration: '27 min' }, { title: 'Channel testing framework', duration: '33 min' }, { title: 'Reading your funnel correctly', duration: '25 min' }, { title: 'Doubling down vs. diversifying', duration: '31 min' } ] },
    { id: 5, title: 'Deep Learning: The Missing Math', category: 'data', level: 'advanced', rating: 4.9, hours: 22, price: 89,
      description: "The linear algebra and calculus behind neural networks, taught by actually building backprop from scratch in Python.",
      lessons: [ { title: 'Vectors, matrices & why they matter', duration: '48 min' }, { title: 'Gradients and the chain rule', duration: '52 min' }, { title: 'Building backprop from scratch', duration: '61 min' }, { title: 'Optimizers beyond SGD', duration: '44 min' } ] },
    { id: 6, title: 'TypeScript for Large Codebases', category: 'code', level: 'advanced', rating: 4.8, hours: 13, price: 65,
      description: "Generics, discriminated unions, and type-safe architecture patterns for codebases that need to survive five years.",
      lessons: [ { title: 'Generics that actually help', duration: '35 min' }, { title: 'Discriminated unions in practice', duration: '29 min' }, { title: 'Type-safe API layers', duration: '40 min' }, { title: 'Taming complex inference', duration: '33 min' } ] },
    { id: 7, title: 'Motion Design Fundamentals', category: 'design', level: 'beginner', rating: 4.7, hours: 7, price: 35,
      description: "Principles of timing, easing, and choreography for interface animation — with hands-on exercises in Figma and CSS.",
      lessons: [ { title: 'Timing and easing curves', duration: '24 min' }, { title: 'Choreographing multi-element motion', duration: '31 min' }, { title: 'Micro-interactions that feel right', duration: '27 min' }, { title: 'Prototyping in Figma', duration: '29 min' } ] },
    { id: 8, title: 'Negotiation for Engineers', category: 'biz', level: 'beginner', rating: 4.5, hours: 5, price: 25,
      description: "A no-nonsense guide to negotiating offers, scope, and deadlines — built for people who'd rather be writing code.",
      lessons: [ { title: 'Anchoring and framing basics', duration: '20 min' }, { title: 'Negotiating comp packages', duration: '26 min' }, { title: 'Pushing back on scope', duration: '22 min' }, { title: 'When (and how) to walk away', duration: '19 min' } ] },
    { id: 9, title: 'Kubernetes in Production', category: 'code', level: 'advanced', rating: 4.8, hours: 16, price: 75,
      description: "Everything the docs don't tell you: real failure modes, scaling patterns, and on-call runbooks from production systems.",
      lessons: [ { title: 'Cluster architecture that survives', duration: '38 min' }, { title: 'Autoscaling done right', duration: '35 min' }, { title: 'Debugging production incidents', duration: '47 min' }, { title: 'Writing runbooks that get used', duration: '30 min' } ] }
  ];

  getAll(): Course[] {
    return this.courses;
  }

  getById(id: number): Course | undefined {
    return this.courses.find(c => c.id === id);
  }
}
