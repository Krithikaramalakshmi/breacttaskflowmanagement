import React, { useState } from 'react';
import { Check, Clock, Edit3, Trash2, AlertCircle } from 'lucide-react';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string, completed: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onToggleComplete, 
  onEdit, 
  onDelete 
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getDueDateStatus = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: 'Overdue', color: 'text-red-600' };
    if (diffDays === 0) return { text: 'Due today', color: 'text-orange-600' };
    if (diffDays === 1) return { text: 'Due tomorrow', color: 'text-yellow-600' };
    return { text: `Due in ${diffDays} days`, color: 'text-gray-600' };
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(task.id);
    setIsDeleting(false);
  };

  const dueDateStatus = task.due_date ? getDueDateStatus(task.due_date) : null;

  return (
    <div className={`bg-white rounded-lg border-2 transition-all duration-200 hover:shadow-lg ${
      task.completed ? 'border-emerald-200 bg-emerald-50/30' : 'border-gray-200 hover:border-blue-300'
    }`}>
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start space-x-3 flex-1">
            <button
              onClick={() => onToggleComplete(task.id, !task.completed)}
              className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                task.completed
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'
              }`}
            >
              {task.completed && <Check className="w-3 h-3" />}
            </button>
            <div className="flex-1 min-w-0">
              <h3 className={`font-medium text-gray-900 transition-all duration-200 ${
                task.completed ? 'line-through text-gray-500' : ''
              }`}>
                {task.title}
              </h3>
              {task.description && (
                <p className={`text-sm mt-1 transition-all duration-200 ${
                  task.completed ? 'text-gray-400 line-through' : 'text-gray-600'
                }`}>
                  {task.description}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-3">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
              {task.priority} priority
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200">
              {task.category}
            </span>
          </div>
          
          {task.due_date && dueDateStatus && (
            <div className={`flex items-center space-x-1 text-xs ${dueDateStatus.color}`}>
              <Clock className="w-3 h-3" />
              <span>{dueDateStatus.text}</span>
            </div>
          )}
        </div>

        {task.due_date && getDueDateStatus(task.due_date).text === 'Overdue' && !task.completed && (
          <div className="mt-3 flex items-center space-x-2 text-xs text-red-600 bg-red-50 p-2 rounded-lg border border-red-200">
            <AlertCircle className="w-3 h-3" />
            <span>This task is overdue</span>
          </div>
        )}
      </div>
    </div>
  );
};