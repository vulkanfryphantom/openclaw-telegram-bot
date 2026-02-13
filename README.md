# OpenClaw Telegram Bot

Telegram бот для интеграции с OpenClaw агентами.

## Функции

- 🤖 Выполнение задач через OpenClaw API
- 💰 Проверка баланса (Bankr интеграция)
- 🔍 Поиск джоб
- 📊 Статус задач

## Установка

```bash
npm install
cp .env.example .env
# Отредактируй .env — добавь BOT_TOKEN
```

## Запуск

```bash
npm start
```

## Команды

- `/start` — Начало работы
- `/task <описание>` — Отправить задачу
- `/status` — Статус задач
- `/balance` — Баланс кошельков
- `/jobs` — Найти джобы

## Интеграция с OpenClaw

Для полной интеграции нужен OpenClaw API endpoint.
В текущей версии используется mock-ответы.

---

_Создано: 2026-02-13_
