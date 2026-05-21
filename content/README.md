# Контент Akacia

Курсы и roadmaps хранятся как файлы — это Git-as-CMS. Любой может предложить изменения через Pull Request.

## Структура

```
content/
├── courses/
│   └── {slug}/
│       ├── meta.yaml
│       └── lessons/
│           └── 01-intro.md
└── roadmaps/
    └── {slug}.yaml
```

## Курс: meta.yaml

```yaml
id: python-basics
slug: python-basics
title: Основы Python
description: Бесплатный курс для начинающих
level: beginner
duration: 4 недели
tags:
  - python
  - backend
```

## Урок: frontmatter в Markdown

```markdown
---
id: intro
slug: intro
title: Введение в Python
order: 1
---

# Введение

Текст урока...
```

## Roadmap: YAML

```yaml
id: frontend
slug: frontend
title: Frontend Developer
description: Путь от HTML до React
level: beginner
tags:
  - frontend
  - javascript

nodes:
  - id: html
    label: HTML & CSS
    description: Основы вёрстки
    resources:
      - https://developer.mozilla.org

edges:
  - source: html
    target: javascript
```

## Правила контрибуции

1. Один PR — одна тема (урок, roadmap или правка)
2. Пишите понятно, с примерами кода
3. Проверяйте орфографию и ссылки
4. Не добавляйте платный контент за paywall
