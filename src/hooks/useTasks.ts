import { useState, useEffect } from 'react';
import { Task } from '../types';
import { supabase } from '../lib/supabase';

export const useTasks = (userId?: string) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setError('Supabase not configured. Please set up your environment variables.');
      setLoading(false);
      return;
    }

    if (userId) {
      fetchTasks();
    }
  }, [userId]);

  const fetchTasks = async () => {
    if (!supabase) {
      setError('Supabase not configured.');
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (task: Omit<Task, 'id' | 'created_at' | 'updated_at' | 'user_id'>) => {
    if (!supabase) {
      return { data: null, error: 'Supabase not configured.' };
    }

    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{ ...task, user_id: userId }])
        .select()
        .single();

      if (error) throw error;
      setTasks(prev => [data, ...prev]);
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create task';
      setError(errorMessage);
      return { data: null, error: errorMessage };
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    if (!supabase) {
      return { data: null, error: 'Supabase not configured.' };
    }

    try {
      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setTasks(prev => prev.map(task => task.id === id ? data : task));
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update task';
      setError(errorMessage);
      return { data: null, error: errorMessage };
    }
  };

  const deleteTask = async (id: string) => {
    if (!supabase) {
      return { error: 'Supabase not configured.' };
    }

    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTasks(prev => prev.filter(task => task.id !== id));
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete task';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    refetch: fetchTasks,
  };
};