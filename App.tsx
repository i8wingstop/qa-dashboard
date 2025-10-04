
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { AddTaskForm } from './components/AddTaskForm';
import { TaskTable } from './components/TaskTable';
import { useTaskManager } from './hooks/useTaskManager';
import { analyzeStatusWithAI } from './services/geminiService';
import { sendDiscordMessage, sendTelegramNotification } from './services/notificationService';
import type { Task, TaskStatus } from './types';

// Mock developer responses for simulation
const MOCK_DEV_RESPONSES = {
  completed: [
    "It's done and pushed to staging.",
    "Yep, finished this morning.",
    "All set, ready for QA.",
    "Completed. You can test it now.",
  ],
  incomplete: [
    "Still working on it, found a few edge cases.",
    "Blocked by the API team.",
    "Almost done, should be ready tomorrow.",
    "I haven't started this one yet.",
  ],
};

const App: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask } = useTaskManager();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [checkingTaskId, setCheckingTaskId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleCheckStatus = useCallback((taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) {
      showNotification('Task not found.', 'error');
      return;
    }

    setCheckingTaskId(taskId);
    showNotification(`Pinging developers for ${task.requestId}...`, 'info');

    // 1. Simulate sending a message to Discord
    sendDiscordMessage(task)
      .then(() => {
        showNotification(`Status request sent for ${task.requestId}. Awaiting developer response...`, 'info');
        
        // 2. Simulate a delayed developer response
        const responseDelay = 5000 + Math.random() * 5000; // 5-10 second delay
        setTimeout(() => {
          const isCompletedScenario = Math.random() > 0.5;
          const responses = isCompletedScenario ? MOCK_DEV_RESPONSES.completed : MOCK_DEV_RESPONSES.incomplete;
          const devResponse = responses[Math.floor(Math.random() * responses.length)];

          showNotification(`Developer replied for ${task.requestId}. Waiting 5 mins to ensure conversation is complete.`, 'info');

          // 3. Wait 5 minutes after reply to ensure conversation has ended
          const analysisDelay = 300000; // 5 minutes in milliseconds
          setTimeout(() => {
            showNotification(`Analyzing response for ${task.requestId}: "${devResponse}"`, 'info');

            // 4. Analyze the response with AI
            analyzeStatusWithAI(devResponse)
              .then(async (isCompleted) => {
                // 5. Update status and send notifications if completed
                if (isCompleted) {
                  updateTask(taskId, { status: 'Completed' });
                  await sendTelegramNotification(task);
                  showNotification(`${task.requestId} is complete! Notified you on Telegram.`, 'success');
                } else {
                  showNotification(`${task.requestId} is still in progress. No status change.`, 'info');
                }
              })
              .catch(error => {
                console.error('Error analyzing status:', error);
                showNotification('Failed to analyze developer response.', 'error');
              })
              .finally(() => {
                // The button is re-enabled if the task isn't completed.
                // If it is completed, it will be removed by the re-render.
                setCheckingTaskId(null);
              });
          }, analysisDelay);
        }, responseDelay);
      })
      .catch(error => {
        console.error('Error sending Discord message:', error);
        showNotification('Failed to send status request.', 'error');
        setCheckingTaskId(null);
      });
  }, [tasks, updateTask]);

  const handleStatusChange = (taskId: string, status: TaskStatus) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      updateTask(taskId, { status });
      showNotification(`Status for ${task.requestId} manually updated to ${status}.`, 'success');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <Header onAddTaskClick={() => setIsFormVisible(!isFormVisible)} />
      
      {notification && (
        <div className={`fixed top-20 right-5 p-4 rounded-lg shadow-lg text-white ${notification.type === 'success' ? 'bg-green-600' : notification.type === 'error' ? 'bg-red-600' : 'bg-blue-600'}`}>
          {notification.message}
        </div>
      )}

      <main className="container mx-auto p-4 md:p-8">
        {isFormVisible && (
          <div className="mb-8">
            <AddTaskForm
              onAddTask={(task) => {
                addTask(task);
                setIsFormVisible(false);
                showNotification(`Task ${task.requestId} added successfully.`, 'success');
              }}
              onCancel={() => setIsFormVisible(false)}
            />
          </div>
        )}

        <div className="bg-slate-800 rounded-xl shadow-2xl overflow-hidden">
          <TaskTable
            tasks={tasks}
            onCheckStatus={handleCheckStatus}
            onDeleteTask={(id) => {
              const task = tasks.find(t => t.id === id);
              deleteTask(id);
              if (task) showNotification(`Task ${task.requestId} deleted.`, 'success');
            }}
            onStatusChange={handleStatusChange}
            checkingTaskId={checkingTaskId}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
