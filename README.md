# Github-ish-skin-BugZilla

## Скриншоты / Screenshots

| Тёмная тема / Dark | Светлая тема / Light |
| --- | --- |
| ![Главная страница, тёмная тема](docs/screenshots/home-dark.jpg) | ![Главная страница, светлая тема](docs/screenshots/home-light.jpg) |
| ![Список ошибок, тёмная тема](docs/screenshots/bug-list-dark.jpg) | ![Список ошибок, светлая тема](docs/screenshots/bug-list-light.jpg) |
| ![Карточка ошибки, тёмная тема](docs/screenshots/bug-view-dark.jpg) | ![Карточка ошибки, светлая тема](docs/screenshots/bug-view-light.jpg) |

<p align="center">
  <img src="docs/screenshots/home-mobile-dark.jpg" width="260" alt="Главная страница на мобильном">
  <img src="docs/screenshots/bug-list-mobile-dark.jpg" width="260" alt="Список ошибок на мобильном">
</p>

![Расширенный поиск, тёмная тема](docs/screenshots/search-dark.jpg)

## Русский

### Цель
Проект превращает Alt Bugzilla в аккуратный интерфейс в духе современного GitHub:
светлая и тёмная темы, адаптивная вёрстка от 320 px, читаемые метки, доступные
фокусные состояния и сохранение штатных элементов управления Bugzilla.


## Установка расширения с Tampermonkey:

1. Установите расширение **[Tampermonkey](https://www.tampermonkey.net/)** (Альтернатива для Safari: **[UserScripts](https://apps.apple.com/app/userscripts/id1463298887)**)
2. **[«Установите Скрипт»](https://raw.githubusercontent.com/CatSema/Github-ish-skin-BugZilla/refs/heads/master/altbugzilla.user.js)**

### Установка расширения с User JavaScript and CSS Extension:

1. Установите расширение **User JavaScript and CSS** для Chrome:  
   [User JavaScript and CSS Extension](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld?hl=ru)

2. В расширении:
   - Добавьте следующий модуль:  
     [MD5.js с CDNJS](https://cdnjs.cloudflare.com/ajax/libs/crypto-js/3.1.2/rollups/md5.js)
   - Включите модуль в правом верхнем углу.

3. Добавьте следующие ресурсы:
   - CSS: [Custom CSS](styles.css)
   - JavaScript: [Custom JS](script.js)

---

## English

### Purpose
This project provides a GitHub-inspired interface for ALT Bugzilla with automatic
light/dark themes, responsive layouts from 320 px, accessible labels and focus states,
and non-destructive styling of Bugzilla's native controls.

## Installing the extension with Tampermonkey:

1. Install the extension **[Tampermonkey](https://www.tampermonkey.net/)** (An alternative for Safari: **[UserScripts](https://apps.apple.com/app/userscripts/id1463298887)**)
2. **[«Install the Script»](https://raw.githubusercontent.com/CatSema/Github-ish-skin-BugZilla/refs/heads/master/altbugzilla.user.js)**

### Installation the extension with User JavaScript and CSS:

1. Install the **User JavaScript and CSS** Chrome extension:  
   [User JavaScript and CSS Extension](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld?hl=en)

2. In the extension:
   - Add the following module:  
     [MD5.js from CDNJS](https://cdnjs.cloudflare.com/ajax/libs/crypto-js/3.1.2/rollups/md5.js)
   - Enable the module in the top right corner.

3. Add the following resources:
   - CSS: [Custom CSS](styles.css)
   - JavaScript: [Custom JS](script.js)


