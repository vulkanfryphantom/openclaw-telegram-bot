require('dotenv').config();
const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

// Store active sessions
const sessions = new Map();

// Start command
bot.start((ctx) => {
  ctx.reply(
    '🦞 OpenClaw Agent Bot\n\n' +
    'Я подключён к OpenClaw API и могу:\n' +
    '• Выполнять задачи\n' +
    '• Искать информацию\n' +
    '• Автоматизировать рутину\n\n' +
    'Используй /help для списка команд'
  );
});

// Help command
bot.help((ctx) => {
  ctx.reply(
    'Доступные команды:\n\n' +
    '/start - Начать работу\n' +
    '/task <описание> - Отправить задачу агенту\n' +
    '/status - Проверить статус\n' +
    '/balance - Баланс кошельков\n' +
    '/jobs - Найти джобы\n' +
    '/help - Помощь'
  );
});

// Task command
bot.command('task', async (ctx) => {
  const task = ctx.message.text.replace('/task', '').trim();
  if (!task) {
    return ctx.reply('❌ Укажи задачу. Пример: /task Найти аирдропы на этой неделе');
  }
  
  const taskId = Date.now().toString();
  sessions.set(taskId, { task, status: 'processing', user: ctx.from.id });
  
  ctx.reply(`✅ Задача #${taskId} принята: "${task}"\n🔄 Обрабатываю...`);
  
  // TODO: Integrate with OpenClaw API
  setTimeout(() => {
    sessions.set(taskId, { ...sessions.get(taskId), status: 'completed', result: 'Задача выполнена (demo)' });
    ctx.reply(`✅ Задача #${taskId} выполнена!\n\nРезультат: Демо-ответ`);
  }, 3000);
});

// Status command
bot.command('status', (ctx) => {
  const userTasks = Array.from(sessions.entries())
    .filter(([_, s]) => s.user === ctx.from.id)
    .slice(-5);
  
  if (userTasks.length === 0) {
    return ctx.reply('Нет активных задач');
  }
  
  let msg = '📊 Твои задачи:\n\n';
  userTasks.forEach(([id, s]) => {
    msg += `#${id}: ${s.status === 'completed' ? '✅' : '🔄'} ${s.task.slice(0, 30)}...\n`;
  });
  ctx.reply(msg);
});

// Balance command (via Bankr)
bot.command('balance', async (ctx) => {
  ctx.reply(
    '💰 Кошельки:\n\n' +
    'Base: 0 ETH ($0)\n' +
    'Solana: 0 SOL ($0)\n\n' +
    'Для пополнения: /deposit'
  );
});

// Jobs command
bot.command('jobs', async (ctx) => {
  ctx.reply(
    '🔍 Активные джобы:\n\n' +
    '1. Telegram Bot Integration - 0.08 ETH\n' +
    '2. Data Scraping - 0.05 ETH\n' +
    '3. Market Analysis - 0.05 ETH\n\n' +
    'Подробнее: https://clawork.xyz/jobs'
  );
});

// Error handler
bot.catch((err, ctx) => {
  console.error('Bot error:', err);
  ctx.reply('❌ Ошибка. Попробуй позже.');
});

// Launch
bot.launch();
console.log('🦞 Bot started');

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
