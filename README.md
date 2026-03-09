# Angular Menu App — Тестовое задание

Мини-приложение на **Angular 19** с использованием **Signals**.

## Структура

```
src/
  app/
    home/               # Страница приветствия
    menu/               # Страница меню с чекбоксами
    shared/
      menu.service.ts   # Сервис с данными (Signals)
    app.component.*     # Корневой компонент + header
    app.routes.ts       # Маршруты
    app.config.ts
  main.ts
  index.html
  styles.css
```

## Запуск

```bash
npm install
npm start
```

Откройте http://localhost:4200

## Деплой на GitHub Pages

```bash
npm run build:gh-pages
npx angular-cli-ghpages --dir=dist/angular-menu-app/browser
```

> Замените `angular-menu-app` в `build:gh-pages` на имя вашего репозитория.

## Возможности

- **Страница 1** — приветствие + ссылка на страницу меню
- **Страница 2** — боковое меню с разделами, список элементов с чекбоксами
- **Заголовок** — отображает текущий раздел, количество выбранных пунктов и их суммарное значение (только на странице меню)
- Состояние управляется через **Angular Signals** (без NgRx, без Subject/BehaviorSubject)
- Все данные — статичный JSON в сервисе
