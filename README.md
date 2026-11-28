# spicy-lyrics-morney-extension
 Spicy Lyrics provider for Morney.
# Spicy Lyrics for Morney

[English](#english) | [Русский](#русский)

---

## English

A lightweight and fast lyrics provider extension for the **Morney** iOS app. It fetches line-synced lyrics directly from the Spicy Lyrics API and displays them perfectly in Morney.

### Features
- **Line-Synced Lyrics:** Fetches precise timings (`LINE_SYNCED`) for smooth scrolling.
- **Built-in Proxy:** Uses a custom Cloudflare Worker to bypass iOS CORS and header restrictions, ensuring stable requests.
- **Works out of the box:** The extension comes pre-configured with a default proxy and key. Just install and play.

### Installation
1. Go to the **Releases** tab on the right side of this repository.
2. Download the latest `spicy-lyrics.sflx` file.
3. Open **Morney** -> Settings -> Extensions -> Install Extension.
4. Select the downloaded file. You are done!

### How to use your own API Key
The default proxy is maintained by the author and uses a shared API key. If you want to use your own personal key (for example, if the default one hits rate limits), **you will have to modify the extension code yourself**.

1. Unzip the `.sflx` file (it's a standard ZIP archive).
2. Open `index.js` in a text editor.
3. Change the `PROXY_URL` variable. You **must** point it to your own proxy server (the author does not provide the worker source code).
4. Open `manifest.json` and add your proxy domain to `permissions.network`.
5. Zip the files back and rename to `.sflx`.
6. Enter your own `sl_pk_...` key in Morney's extension settings.

*Note: If you use the default proxy, your custom key entered in the settings will be passed through and used instead of the default one. However, for full privacy, self-hosting is required.*

### For Developers (Architecture)
- `manifest.json`: The extension manifest, declaring the `lyrics_provider` type and network permissions.
- `index.js`: The main logic. It searches for the track on Deezer to get its ISRC, then requests the lyrics from the Spicy API via the proxy.

### Credits & Maintenance
- **Author:** [@m9xvii](https://github.com/m9xvii)
- **Notice:** The default API key is maintained by the author and may be rotated periodically if it gets abused or rate-limited. To ensure uninterrupted service, always use your own key.

---

## Русский

Легкое и быстрое расширение для получения текстов песен для iOS-приложения **Morney**. Оно напрямую загружает синхронизированные тексты из Spicy Lyrics и корректно отображает их в плеере.

### Особенности
- **Построчная синхронизация:** Получает точные тайминги (`LINE_SYNCED`) для плавной прокрутки текста.
- **Встроенный прокси:** Использует собственный Cloudflare Worker для обхода ограничений iOS (CORS и заголовки), обеспечивая стабильные запросы.
- **Работает из коробки:** Расширение уже настроено на дефолтный прокси и ключ. Просто установи и слушай.

### Установка
1. Перейдите во вкладку **Releases** (справа на странице этого репозитория).
2. Скачайте последний файл `spicy-lyrics.sflx`.
3. Откройте **Morney** -> Настройки -> Расширения -> Установить расширение.
4. Выберите скачанный файл. Готово!

### Как использовать свой ключ
Дефолтный прокси поддерживается автором и использует общий ключ. Если вы хотите использовать свой личный ключ (например, если общий уперся в лимиты), **вам придется изменить код расширения самостоятельно**.

1. Распакуйте файл `.sflx` (это обычный ZIP-архив).
2. Откройте `index.js` в любом текстовом редакторе.
3. Измените переменную `PROXY_URL`. Вам **нужно** указать свой собственный прокси-сервер (исходный код воркера автор не предоставляет).
4. Откройте `manifest.json` и добавьте домен вашего прокси в `permissions.network`.
5. Запакуйте файлы обратно в zip и переименуйте в `.sflx`.
6. Впишите ваш ключ `sl_pk_...` в настройках расширения в Morney.

*Примечание: Если вы используете дефолтный прокси, ваш ключ из настроек будет передан и использован вместо дефолтного. Однако для полной приватности потребуется свой сервер.*

### Для разработчиков (Архитектура)
- `manifest.json`: Манифест расширения, объявляющий тип `lyrics_provider` и разрешения сети.
- `index.js`: Основная логика. Ищет трек в Deezer для получения ISRC, а затем запрашивает текст из Spicy API через прокси.

### Авторство и поддержка
- **Автор:** [@m9xvii](https://github.com/m9xvii)
- **Важно:** Дефолтный API-ключ поддерживается автором и может периодически меняться. Для бесперебойной работы всегда лучше использовать свой ключ.