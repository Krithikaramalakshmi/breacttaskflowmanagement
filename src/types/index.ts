export interface User {
  id: string;
  email: string;
  full_name?: string;
  created_at: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  due_date?: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  user_id: string;
}

export interface ChatMessage {
  id: string;
  message: string;
  response: string;
  timestamp: string;
}