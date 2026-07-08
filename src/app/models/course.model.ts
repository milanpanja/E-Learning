export type CourseCategory = 'code' | 'data' | 'design' | 'biz';
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Lesson {
  title: string;
  duration: string;
}

export interface Course {
  id: number;
  title: string;
  category: CourseCategory;
  level: CourseLevel;
  rating: number;
  hours: number;
  price: number;
  description: string;
  lessons: Lesson[];
}
