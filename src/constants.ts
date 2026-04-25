export const CLASSES = [
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10'
];

export const SUBJECTS = [
  'Mathematics',
  'Science',
  'English',
  'Hindi',
  'Social Science'
];

export type Note = {
  id: string;
  class: string;
  subject: string;
  chapterName: string;
  content: string;
  teacherId: string;
  teacherName: string;
  createdAt: any;
};
