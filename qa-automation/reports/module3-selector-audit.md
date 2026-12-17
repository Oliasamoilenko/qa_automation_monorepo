# Звіт: аудит селекторів і DOM-дерева Tasteorama

## Крок 2. Пріоритет атрибутів: форма входу (`/auth/login`)

Шкала: 1 — `data-testid`, 2 — `id`, 3 — інші атрибути (`aria-label`, `name`, `type`), 4 — текст, 5 — `class`.

| Елемент | Доступні атрибути | Пріоритет за шкалою | Обраний локатор | Чому цей пункт, а не вищий |
| --- | --- | --- | --- | --- |
| Поле email | `id="email"`, `name="email"`, `type="email"`, `placeholder`, `class` | 2 | `#email` | `data-testid` немає; `id` унікальний (length = 1) |
| Поле пароля | `id="password"`, `name="password"`, `type="password"`, `placeholder`, `class` | 2 | `#password` | `data-testid` немає; `id` унікальний (length = 1) |
| Кнопка входу | `class`, `type="submit"` | 3 | `button[type="submit"]` | Немає `data-testid` та `id`, клас згенерований; єдина кнопка submit (length = 1) |

## Крок 3. DOM-дерево карток рецептів (головна)

### Чекліст: кнопка збереження

| Питання | Відповідь |
| --- | --- |
| Скільки однакових сусідів? | 12 кнопок на сторінці — кнопка не унікальна |
| Найближчий унікальний предок | За структурою немає; `article` стає унікальним лише через фільтр за назвою рецепта |
| Пряма дитина чи глибший нащадок? | Глибший нащадок `article` (3 рівні) → пробіл |

### Комбінатори

| Пара | Команда | Результат | Коректний? |
| --- | --- | --- | --- |
| картка → назва | `$$('article > [data-testid="Recipe title"]').length` | 0 | ❌ |
| картка → назва | `$$('article [data-testid="Recipe title"]').length` | 12 | ✅ |
| картка → кнопка збереження | `$$('article > [data-testid="Save recipe button"]').length` | 0 | ❌ |
| картка → кнопка збереження | `$$('article [data-testid="Save recipe button"]').length` | 12 | ✅ |

## Крок 4. DevTools: сценарій «неправильний пароль»

| Пункт | Результат |
| --- | --- |
| Умова появи | Сповіщення після сабміту з невалідним паролем, зникає за ~5 с |
| Селектор | `.Toastify__toast--error` |
| Унікальність | `$$('[role="alert"]').length` = 1 (поки сповіщення видно) |
| Console | `401 (Unauthorized)` для `localhost:4040`, JS-помилок застосунку немає |
| Network | `POST http://localhost:4040/api/auth/login` |
| Статус-код | `401 Unauthorized` |
| Час виконання | ~196 ms |

## Крок 5. CSS-селектори: реєстрація і головна

| Що перевіряємо | Команда | Результат |
| --- | --- | --- |
| Усі поля пароля | `$$('input[type="password"]').length` | 2 |
| Одне поле через `id` | `$$('#password').length` | 1 |
| `>`: чекбокс у `label` | `$$('label > input[type="checkbox"]').length` | 1 |
| `+`: сусід після чекбокса | `$$('#terms + span').length` | 1 |
| `:checked` до кліку | `$$('#terms:checked').length` | 0 |
| `:checked` після кліку | `$$('#terms:checked').length` | 1 |
| `:disabled` на головній | `$$('button:disabled').length` | 2 |
| Звуження через `aria-label` | `$$('button[aria-label="previous page"]:disabled').length` | 1 |

## Крок 6. Підсумкова таблиця

| Елемент | Сторінка | Обраний CSS-селектор | Чому саме він |
| --- | --- | --- | --- |
| Поле email | `/auth/login` | `#email` | `id` унікальний, `data-testid` немає |
| Поле пароля | `/auth/login` | `#password` | `id` унікальний, `data-testid` немає |
| Кнопка входу | `/auth/login` | `button[type="submit"]` | Єдина кнопка submit, клас згенерований |
| Сповіщення про помилку | `/auth/login` | `.Toastify__toast--error` | Стабільний клас бібліотеки, `id` динамічний |
| Назва рецепта | головна | `article [data-testid="Recipe title"]` | `data-testid`, глибший нащадок → пробіл |
| Кнопка збереження | головна | `article [data-testid="Save recipe button"]` | `data-testid`; для конкретного рецепта — фільтр за назвою |
| Поле пошуку | головна | `[data-testid="Search input"]` | `data-testid`, елемент один |
| Стрілка «попередня сторінка» | головна | `button[aria-label="previous page"]` | `aria-label` відрізняє її від інших кнопок |
| Поле пароля | `/auth/register` | `#password` | `type="password"` дає 2, `id` — 1 |
| Чекбокс погодження | `/auth/register` | `#terms` | `id` унікальний |
| Галочка чекбокса | `/auth/register` | `#terms + span` | Знаходиться як сусід одразу після `#terms` |