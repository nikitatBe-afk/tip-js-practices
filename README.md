# Технологии индустриального программирования

Учебный репозиторий практических работ по JavaScript.

## Автор

Имя: Бешляга Никита
Группа: ЭФБО-17-25

## Практические работы

- [Практическая работа № 1](./practice-01/README.md)
- [Практическая работа № 2](./practice-02/README.md)
- [Практическая работа № 3](./practice-03/README.md)
- [Практическая работа № 4](./practice-04/README.md)
- [Практическая работа № 5](./practice-05/README.md)
- [Практическая работа № 6](./practice-06/README.md)
- [Практическая работа № 7](./practice-07/README.md)
- [Практическая работа № 8](./practice-08/README.md)
- [Практическая работа № 9](./practice-09/README.md)
- [Практическая работа № 10](./practice-10/README.md)
- [Практическая работа № 11](./practice-11/README.md)
- [Практическая работа № 12](./practice-12/README.md)
- [Практическая работа № 13](./practice-13/README.md)
- [Практическая работа № 14](./practice-14/README.md)

## Контрольная работа № 5

- [Отчёт КР5, Бешляга Н. А.](./reports/КР5_ЭФБО-17-25_БешлягаНА.docx)

## Запуск приложения с PostgreSQL

Нужны Node.js 24 и запущенный PostgreSQL. Для новой пустой учебной базы
создайте `tip_tasks` и загрузите схему и данные из `practice-12/sql`:

```bash
createdb tip_tasks
psql -X -v ON_ERROR_STOP=1 -d tip_tasks -f practice-12/sql/01_schema.sql
psql -X -v ON_ERROR_STOP=1 -d tip_tasks -f practice-12/sql/02_seed.sql
```

Скопируйте `practice-12/.env.example` в `practice-12/.env` и задайте
`DATABASE_URL` для своей роли PostgreSQL. На macOS с локальной ролью
можно подключиться через Unix socket:

```dotenv
DATABASE_URL=postgresql://YOUR_USER@/tip_tasks?host=/tmp
```

Запустите сервер и клиент в разных терминалах:

```bash
cd practice-12 && npm install && npm start
```

```bash
cd practice-08 && npm install && npm run dev
```

Клиент: <http://127.0.0.1:5173/>. Проверка API:
<http://127.0.0.1:5505/api/health>. `practice-08` использует этот адрес API
по умолчанию. Базу и скрипты инициализации не запускайте повторно поверх
данных, которые нужно сохранить.
