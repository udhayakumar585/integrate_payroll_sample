import React from 'react';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const PendingTasks = () => {
  const { tasks, completeTask } = useData();
  const pendingItems = tasks ? tasks.filter(t => t.status === 'Pending') : [];

  const getPriorityColor = (p) => {
    if (p === 'High') return 'text-red-600 bg-red-50';
    if (p === 'Medium') return 'text-orange-600 bg-orange-50';
    return 'text-blue-600 bg-blue-50';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-full">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-700">Action Items</h3>
            <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-xs font-bold">{pendingItems.length}</span>
        </div>
        <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock size={12} /> Live
        </span>
      </div>

      <div className="space-y-3">
        {pendingItems.length === 0 ? (
            <div className="text-center py-8 text-gray-400">All caught up!</div>
        ) : (
            pendingItems.map((task) => (
            <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-50 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-3">
                <div className={`mt-1 p-1 rounded ${task.priority === 'High' ? 'text-red-500' : 'text-gray-400'}`}>
                    <AlertTriangle size={16} />
                </div>
                <div>
                    <h4 className="text-sm font-medium text-gray-800">{task.title}</h4>
                    <div className="flex gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                    </span>
                    <span className="text-xs text-gray-400">{task.due}</span>
                    </div>
                </div>
                </div>
                
                <button 
                onClick={() => completeTask(task.id)}
                className="text-gray-300 hover:text-green-600 transition-colors"
                title="Mark Complete"
                >
                <CheckCircle size={20} />
                </button>
            </div>
            ))
        )}
      </div>
    </div>
  );
};

export default PendingTasks;