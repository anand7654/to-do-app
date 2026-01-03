export interface Task {
  id: number;
  title: string;
  category: 'Work' | 'Health' | 'Others';
  completed: boolean;
  createdAt: Date;
}
