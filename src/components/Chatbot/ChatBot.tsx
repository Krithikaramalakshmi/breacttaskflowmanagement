import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Bot, User, X } from 'lucide-react';
import { Task } from '../../types';

interface ChatBotProps {
  tasks: Task[];
  isOpen: boolean;
  onToggle: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export const ChatBot: React.FC<ChatBotProps> = ({ tasks, isOpen, onToggle }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your task assistant. I can help you with information about your tasks. Try asking me things like 'What tasks are due today?' or 'Show me my high priority tasks'.",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Get current date for date-based queries
    const today = new Date();
    const todayStr = today.toDateString();
    
    // Filter tasks based on different criteria
    const pendingTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);
    const highPriorityTasks = tasks.filter(task => task.priority === 'high' && !task.completed);
    const dueTodayTasks = tasks.filter(task => {
      if (!task.due_date) return false;
      const taskDate = new Date(task.due_date);
      return taskDate.toDateString() === todayStr && !task.completed;
    });
    const overdueTasks = tasks.filter(task => {
      if (!task.due_date) return false;
      const taskDate = new Date(task.due_date);
      return taskDate < today && !task.completed;
    });

    // Query patterns and responses
    if (message.includes('pending') || message.includes('todo') || message.includes('incomplete')) {
      if (pendingTasks.length === 0) {
        return "Great job! You have no pending tasks right now. 🎉";
      }
      return `You have ${pendingTasks.length} pending tasks:\n\n${pendingTasks.slice(0, 5).map((task, i) => `${i + 1}. ${task.title} (${task.priority} priority)`).join('\n')}${pendingTasks.length > 5 ? `\n... and ${pendingTasks.length - 5} more` : ''}`;
    }

    if (message.includes('completed') || message.includes('done') || message.includes('finished')) {
      if (completedTasks.length === 0) {
        return "You haven't completed any tasks yet. Time to get started! 💪";
      }
      return `You've completed ${completedTasks.length} tasks! Here are your recent accomplishments:\n\n${completedTasks.slice(0, 5).map((task, i) => `${i + 1}. ${task.title}`).join('\n')}`;
    }

    if (message.includes('due today') || message.includes('today')) {
      if (dueTodayTasks.length === 0) {
        return "You have no tasks due today. Perfect time to get ahead! ✨";
      }
      return `You have ${dueTodayTasks.length} tasks due today:\n\n${dueTodayTasks.map((task, i) => `${i + 1}. ${task.title} (${task.priority} priority)`).join('\n')}`;
    }

    if (message.includes('overdue') || message.includes('late')) {
      if (overdueTasks.length === 0) {
        return "No overdue tasks! You're staying on top of everything. 👏";
      }
      return `You have ${overdueTasks.length} overdue tasks that need attention:\n\n${overdueTasks.map((task, i) => `${i + 1}. ${task.title} (Due: ${new Date(task.due_date!).toLocaleDateString()})`).join('\n')}`;
    }

    if (message.includes('high priority') || message.includes('urgent') || message.includes('important')) {
      if (highPriorityTasks.length === 0) {
        return "No high priority tasks pending. You're managing priorities well! 🎯";
      }
      return `You have ${highPriorityTasks.length} high priority tasks:\n\n${highPriorityTasks.map((task, i) => `${i + 1}. ${task.title}${task.due_date ? ` (Due: ${new Date(task.due_date).toLocaleDateString()})` : ''}`).join('\n')}`;
    }

    if (message.includes('statistics') || message.includes('stats') || message.includes('progress')) {
      const totalTasks = tasks.length;
      const completionRate = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;
      return `Here are your task statistics:\n\n📊 Total Tasks: ${totalTasks}\n✅ Completed: ${completedTasks.length}\n⏳ Pending: ${pendingTasks.length}\n🎯 Completion Rate: ${completionRate}%\n🔥 High Priority: ${highPriorityTasks.length}`;
    }

    if (message.includes('category') || message.includes('categories')) {
      const categoryStats = tasks.reduce((acc, task) => {
        acc[task.category] = (acc[task.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const categoryList = Object.entries(categoryStats)
        .map(([category, count]) => `• ${category}: ${count} tasks`)
        .join('\n');
      
      return `Here's a breakdown of your tasks by category:\n\n${categoryList}`;
    }

    // Default response for unrecognized queries
    const suggestions = [
      "What tasks are pending?",
      "What's due today?",
      "Show me high priority tasks",
      "What are my task statistics?",
      "What tasks are overdue?",
      "Show me completed tasks"
    ];
    
    return `I didn't quite understand that. Here are some things you can ask me:\n\n${suggestions.map(s => `• ${s}`).join('\n')}`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Task Assistant</h3>
            <p className="text-xs text-blue-100">Online</p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="p-1 text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-all duration-200"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[80%] ${
              message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.sender === 'user' 
                  ? 'bg-blue-600' 
                  : 'bg-gradient-to-br from-purple-500 to-blue-600'
              }`}>
                {message.sender === 'user' ? (
                  <User className="w-3 h-3 text-white" />
                ) : (
                  <Bot className="w-3 h-3 text-white" />
                )}
              </div>
              <div className={`rounded-2xl px-4 py-2 ${
                message.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}>
                <p className="text-sm whitespace-pre-line">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
              <div className="bg-gray-100 rounded-2xl px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your tasks..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};