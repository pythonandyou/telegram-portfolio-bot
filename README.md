# Telegram Portfolio Bot 🤖

A feature-rich Telegram bot demonstrating Node.js backend development, API integration, and user data management.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-green) ![License](https://img.shields.io/badge/License-MIT-yellow) ![Telegram](https://img.shields.io/badge/Telegram-Bot-blue)

## ✨ Features

| Command | Description |
|---------|-------------|
| `/start` | Welcome message and bot introduction |
| `/help` | List all available commands |
| `/status` | Show bot status, uptime, and statistics |
| `/echo <text>` | Echo text back (for testing) |
| `/weather <city>` | Get current weather for any city |
| `/stats` | View your personal usage statistics |

### Technical Features

- ✅ **User Data Management** - Persistent storage of user information
- ✅ **Command Handling** - Robust command parser with error handling
- ✅ **API Integration** - Telegram Bot API + wttr.in Weather API
- ✅ **Logging System** - Track all interactions
- ✅ **Error Handling** - Graceful error handling and recovery
- ✅ **Data Persistence** - JSON file storage for user data

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| **Runtime** | Node.js 18+ |
| **Framework** | node-telegram-bot-api |
| **APIs** | Telegram Bot API, wttr.in Weather API |
| **Storage** | JSON file-based |
| **Config** | dotenv |

## 📋 Prerequisites

- Node.js 18 or higher
- Telegram account
- Bot token from @BotFather

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/pythonandyou/telegram-portfolio-bot.git
cd telegram-portfolio-bot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Your Bot

1. Open Telegram and search for **@BotFather**
2. Send `/newbot`
3. Choose a name (e.g., `MyPortfolioBot`)
4. Choose a username (must end in `bot`, e.g., `my_portfolio_bot`)
5. Copy the token you receive

### 4. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your token:
```env
BOT_TOKEN=your-telegram-bot-token-here
```

### 5. Run the Bot

```bash
npm start
```

The bot will start and respond to commands immediately!

## 📁 Project Structure

```
telegram-portfolio-bot/
├── index.js          # Main bot logic
├── package.json      # Dependencies
├── .env.example      # Environment template
├── .gitignore        # Git ignore rules
├── data.json         # User data (created at runtime)
└── README.md         # This file
```

## 💡 Use Cases

This bot demonstrates skills valuable for Upwork clients:

1. **Telegram Bot Development** - Custom bots for businesses
2. **API Integration** - Connect Telegram to external services
3. **User Data Management** - Track and store user interactions
4. **Command Handling** - Parse and respond to user commands
5. **Error Handling** - Robust, production-ready code

## 🔧 Extending the Bot

### Add a New Command

```javascript
bot.onText(/\/mycommand/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'My command response!');
});
```

### Add Database Support

Replace `data.json` with:
- MongoDB (mongoose)
- PostgreSQL (pg)
- SQLite (better-sqlite3)

### Add More APIs

The `/weather` command uses wttr.in (free, no key needed). You can add:
- News API
- Crypto prices
- Stock data
- Custom business APIs

## 📊 Bot Statistics

When running, the bot tracks:
- Total users
- Messages per user
- Last active time
- Command usage

Use `/stats` to see your personal statistics.

## 🔒 Security Notes

- Never commit `.env` file
- Keep your bot token secret
- Use environment variables for all secrets
- Validate user input before processing

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**pythonandyou** - [GitHub](https://github.com/pythonandyou)

---

## 🎯 Upwork Portfolio Value

This project demonstrates:

| Skill | Relevance |
|-------|-----------|
| **Node.js Development** | Backend development |
| **API Integration** | Telegram Bot API, Weather API |
| **User Management** | Data storage and retrieval |
| **Command Processing** | Input parsing and handling |
| **Error Handling** | Production-ready code |
| **Documentation** | Clear README and comments |

Perfect for clients looking for:
- Custom Telegram bots
- Automation scripts
- API integrations
- Node.js backend developers

---

*Built with ❤️ for the Telegram developer community*