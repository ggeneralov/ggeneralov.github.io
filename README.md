# ggeneralov.github.io

Личный блог: <https://ggeneralov.github.io/>. Сделан на [Astro](https://astro.build/) и теме [AstroPaper](https://github.com/satnaing/astro-paper) (MIT).

## Новый пост

Создайте файл `src/content/posts/my-post.md`:

```markdown
---
title: Заголовок
pubDatetime: 2027-01-01T10:00:00+03:00
tags:
  - блог
description: Короткое описание для списка постов.
---

Текст поста.
```

С `draft: true` пост не публикуется. После push в `main` сайт обновляется сам.

## Локальный просмотр

```bash
corepack pnpm install
corepack pnpm dev
```
