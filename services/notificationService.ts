
import type { Task } from '../types';

// --- Placeholder Credentials ---
// In a real backend application, these would be securely stored in environment variables.
const DISCORD_CHANNEL_ID = 'YOUR_CHANNEL_ID_HERE';
const TELEGRAM_CHAT_ID = 'YOUR_TELEGRAM_CHAT_ID_HERE';

/**
 * Simulates sending a status check message to a Discord channel.
 * @param task - The task to check the status for.
 */
export const sendDiscordMessage = (task: Task): Promise<void> => {
  return new Promise((resolve) => {
    const message = `[QA Dashboard] @developers What is the status of task **${task.requestId}**: "${task.description}"? Target date was ${task.targetDate}.`;
    
    console.log('--- SIMULATING DISCORD NOTIFICATION ---');
    console.log(`Channel ID: ${DISCORD_CHANNEL_ID}`);
    console.log(`Message: ${message}`);
    console.log('------------------------------------');

    // Simulate network delay
    setTimeout(() => {
      resolve();
    }, 1500);
  });
};

/**
 * Simulates sending a completion notification to a Telegram chat.
 * @param task - The completed task.
 */
export const sendTelegramNotification = (task: Task): Promise<void> => {
  return new Promise((resolve) => {
    const message = `Bug Completed: ${task.requestId} - ${task.description} is completed and ready for testing.`;
    
    console.log('--- SIMULATING TELEGRAM NOTIFICATION ---');
    console.log(`Chat ID: ${TELEGRAM_CHAT_ID}`);
    console.log(`Message: ${message}`);
    console.log('--------------------------------------');

    // Simulate network delay
    setTimeout(() => {
      resolve();
    }, 1000);
  });
};
