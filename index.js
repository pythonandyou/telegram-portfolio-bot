/**
 * Telegram Portfolio Bot
 * A feature-rich Telegram bot demonstrating:
 * - Node.js backend development
 * - API integration (Telegram Bot API)
 * - User data management
 * - Command handling
 * - External API integration (weather)
 * - Logging and error handling
 * 
 * Author: pythonandyou
 * GitHub: https://github.com/pythonandyou/telegram-portfolio-bot
 */

require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const https = require('https');
const fs = require('fs');

// Bot configuration
const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error('❌ Error: BOT_TOKEN is required!');
  console.error('Get your token from @BotFather on Telegram');
  process.exit(1);
}

// Initialize bot with polling
const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// Data storage (JSON file for persistence)
const DATA_FILE = './data.json';
let userData = {};

// Load user data
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      userData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      console.log('✅ User data loaded');
    }
  } catch (err) {
    console.error('⚠️ Error loading data:', err.message);
    userData = {};
  }
}

// Save user data
function saveData() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(userData, null, 2));
  } catch (err) {
    console.error('⚠️ Error saving data:', err.message);
  }
}

// Initialize
loadData();
console.log('🤖 Telegram Portfolio Bot started!');
console.log('📝 Available commands: /start, /help, /status, /echo, /weather, /stats');

// ============================================
// COMMAND HANDLERS
// ============================================

/**
 * /start - Welcome message and introduction
 */
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id.toString();
  
  // Track user
  if (!userData[userId]) {
    userData[userId] = {
      id: userId,
      username: msg.from.username || 'unknown',
      firstName: msg.from.first_name || '',
      lastName: msg.from.last_name || '',
      joinedAt: new Date().toISOString(),
      messageCount: 0,
      lastActive: new Date().toISOString()
    };
    saveData();
  }
  
  const welcomeMessage = `
👋 *Welcome to Portfolio Bot!*

I'm a Telegram bot built with Node.js to demonstrate:
✅ Command handling
✅ User data management  
✅ API integration
✅ Error handling
✅ Logging system

*Commands:*
/start - Show this message
/help - Get help
/status - Bot status
/echo <text> - Echo text back
/weather <city> - Get weather info
/stats - User statistics

🚀 Created by @pythonandyou
📚 GitHub: pythonandyou/telegram-portfolio-bot
  `;
  
  bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'Markdown' });
  logInteraction(userId, '/start');
});

/**
 * /help - Show available commands
 */
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id.toString();
  
  const helpMessage = `
📚 *Available Commands*

/start - Welcome message
/help - Show this help
/status - Bot status and uptime
/echo <text> - Echo your text back
/weather <city> - Get weather for a city
/stats - View your usage statistics

💡 *Tips:*
• Use /echo <text> to test the bot
• Use /weather London for weather
• Use /stats to see your activity
  `;
  
  bot.sendMessage(chatId, helpMessage, { parse_mode: 'Markdown' });
  logInteraction(userId, '/help');
});

/**
 * /status - Show bot status
 */
bot.onText(/\/status/, (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id.toString();
  
  const uptime = process.uptime();
  const hours = Math.floor(uptime / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  const seconds = Math.floor(uptime % 60);
  
  const userCount = Object.keys(userData).length;
  const totalMessages = Object.values(userData).reduce((sum, u) => sum + (u.messageCount || 0), 0);
  
  const statusMessage = `
📊 *Bot Status*

🤖 Status: Online ✅
⏱ Uptime: ${hours}h ${minutes}m ${seconds}s
👥 Users: ${userCount}
💬 Total messages: ${totalMessages}
💾 Data: Persisted to file
🔧 Node.js: ${process.version}

_Last updated: ${new Date().toISOString()}_
  `;
  
  bot.sendMessage(chatId, statusMessage, { parse_mode: 'Markdown' });
  logInteraction(userId, '/status');
});

/**
 * /echo <text> - Echo text back to user
 */
bot.onText(/\/echo (.+)/, (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id.toString();
  const text = match[1];
  
  bot.sendMessage(chatId, `🔊 ${text}`);
  logInteraction(userId, '/echo');
});

/**
 * /weather <city> - Get weather information
 */
bot.onText(/\/weather (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id.toString();
  const city = match[1];
  
  bot.sendMessage(chatId, `🌤 Fetching weather for ${city}...`);
  
  // Using wttr.in (free, no API key needed)
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
  
  https.get(url, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const weather = JSON.parse(data);
        const current = weather.current_condition[0];
        const location = weather.nearest_area[0];
        
        const weatherMessage = `
🌍 *Weather for ${location.areaName[0].value}, ${location.country[0].value}*

🌡 Temperature: ${current.temp_C}°C / ${current.temp_F}°F
☁️ Condition: ${current.weatherDesc[0].value}
💨 Wind: ${current.windspeedKmph} km/h
💧 Humidity: ${current.humidity}%
👁 Visibility: ${current.visibility} km

_Fetched from wttr.in_
        `;
        
        bot.sendMessage(chatId, weatherMessage, { parse_mode: 'Markdown' });
        logInteraction(userId, '/weather');
      } catch (err) {
        bot.sendMessage(chatId, '❌ Could not fetch weather. Try another city.');
      }
    });
  }).on('error', (err) => {
    bot.sendMessage(chatId, '❌ Error fetching weather. Please try again.');
  });
});

/**
 * /stats - Show user statistics
 */
bot.onText(/\/stats/, (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id.toString();
  const user = userData[userId];
  
  if (!user) {
    bot.sendMessage(chatId, '❌ No data found. Send /start first!');
    return;
  }
  
  const statsMessage = `
📊 *Your Statistics*

👤 User: ${user.username || 'Unknown'}
🆔 ID: ${user.id}
📅 Joined: ${new Date(user.joinedAt).toLocaleDateString()}
💬 Messages: ${user.messageCount || 0}
⏰ Last active: ${new Date(user.lastActive).toLocaleString()}

_Thanks for using the bot!_
  `;
  
  bot.sendMessage(chatId, statsMessage, { parse_mode: 'Markdown' });
  logInteraction(userId, '/stats');
});

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Log user interaction
 */
function logInteraction(userId, command) {
  if (userData[userId]) {
    userData[userId].messageCount = (userData[userId].messageCount || 0) + 1;
    userData[userId].lastActive = new Date().toISOString();
    saveData();
  }
  
  console.log(`[${new Date().toISOString()}] User ${userId}: ${command}`);
}

// ============================================
// ERROR HANDLING
// ============================================

// Handle polling errors
bot.on('polling_error', (error) => {
  console.error('❌ Polling error:', error.message);
});

// Handle unknown messages
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id.toString();
  
  // Skip if it's a command
  if (msg.text && msg.text.startsWith('/')) {
    return;
  }
  
  // Log the message
  logInteraction(userId, 'message');
  
  // Optional: Respond to non-command messages
  // bot.sendMessage(chatId, '🤖 I received your message! Use /help to see commands.');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down...');
  saveData();
  bot.stopPolling();
  process.exit(0);
});

module.exports = bot;