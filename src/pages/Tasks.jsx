import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { 
  Plus, 
  Clock, 
  CheckCircle, 
  CheckSquare, 
  Trash, 
  X
} from 'lucide-react';

const Tasks = () => {
  const navigate = useNavigate();
  const { tasks, addTask, completeTask, deleteTask } = useData();
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'Medium', type: 'General' });

  const handleAdd = (e) => {
    e.preventDefault();
    addTask(newTask);
    setShowModal(false);
    setNewTask({ title: '', priority: 'Medium', type: 'General' });
  };

  const pendingTasks = tasks ? tasks.filter(t => t.status === 'Pending') : [];
  const completedTasks = tasks ? tasks.filter(t => t.status === 'Completed') : [];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Task Management</h1>
          <p className="text-gray-500">Track approvals, compliance, and payroll to-dos.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-sm">
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* PENDING COLUMN */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Clock size={18} className="text-orange-500" /> Pending ({pendingTasks.length})
          </h2>
          <div className="space-y-3">
            {pendingTasks.length === 0 && <p className="text-gray-400 text-sm">No pending tasks. Great job!</p>}
            {pendingTasks.map(task => (
              <div key={task.id} className="p-4 rounded-lg border border-gray-100 hover:shadow-md transition bg-white flex justify-between items-center">
                <div>
                   <p className="font-medium text-gray-800">{task.title}</p>
                   <div className="flex gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${task.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>{task.priority}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">{task.type}</span>
                   </div>
                </div>
                <button onClick={() => completeTask(task.id)} className="text-gray-400 hover:text-green-600" title="Mark Complete">
                  <CheckSquare size={24} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* COMPLETED COLUMN */}
        <div className="bg-gray-100 p-6 rounded-xl border border-gray-200 opacity-80">
          <h2 className="font-bold text-gray-600 mb-4 flex items-center gap-2">
            <CheckCircle size={18} className="text-green-600" /> Completed ({completedTasks.length})
          </h2>
          <div className="space-y-3">
            {completedTasks.map(task => (
              <div key={task.id} className="p-4 rounded-lg border border-gray-200 bg-gray-50 flex justify-between items-center">
                <div className="opacity-50 line-through">
                   <p className="font-medium text-gray-800">{task.title}</p>
                </div>
                <button onClick={() => deleteTask(task.id)} className="text-gray-400 hover:text-red-600" title="Delete">
                  <Trash size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ADD TASK MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-xl w-96 shadow-xl">
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-lg">Add New Task</h3>
               <button onClick={() => setShowModal(false)}><X size={20} className="text-gray-400"/></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <input 
                placeholder="Task Title (e.g. Sign Checks)" 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                value={newTask.title} 
                onChange={e => setNewTask({...newTask, title: e.target.value})} 
                required 
              />
              <select 
                className="w-full border p-2 rounded outline-none" 
                value={newTask.priority}
                onChange={e => setNewTask({...newTask, priority: e.target.value})}
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
              <select 
                className="w-full border p-2 rounded outline-none" 
                value={newTask.type}
                onChange={e => setNewTask({...newTask, type: e.target.value})}
              >
                <option value="General">General</option>
                <option value="Approval">Approval</option>
                <option value="Compliance">Compliance</option>
                <option value="Payroll">Payroll</option>
              </select>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700">Add Task</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;