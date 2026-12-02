# Яндекс Практикум через Playwright

Две команды для работы с кабинетом Яндекс Практикума в существующем Chrome. `practicum-mcp` запускает Playwright MCP, а `practicum` подключает Playwright CLI и открывает кабинет. Оба инструмента работают через интерфейс портала с правами текущего Яндекс ID. Возможность сохранения зависит от прав аккаунта и раздела.

## Зависимости

- Node.js 20 или новее, npm и Git.
- Google Chrome с [Playwright Extension](https://github.com/microsoft/playwright-mcp/blob/main/extension/README.md). Используйте профиль Chrome `Default` и войдите в [Яндекс Практикум](https://practicum.yandex.ru/) в этом профиле.
- Установленный Codex или Claude Code для работы с MCP. Для CLI достаточно Chrome, расширения и Node.js.

В PowerShell скачайте репозиторий и установите зависимости:

```powershell
git clone https://github.com/worodor94-coder/practicum-playwright.git
Set-Location practicum-playwright
npm.cmd ci --ignore-scripts
```

## Установка в Codex

Если Playwright MCP уже подключён к нужному Chrome через расширение, используйте его. Для отдельной регистрации запустите из папки проекта:

```powershell
$mcp = (Resolve-Path .\practicum-mcp.cjs).Path
$node = (Get-Command node.exe).Source
codex mcp add practicum -- $node $mcp
codex mcp get practicum
```

Откройте новый чат. Попросите Codex открыть `https://practicum.yandex.ru/profile/` через MCP `practicum`. Если расширение запросит доступ, выберите вкладку Практикума в текущем Chrome.

## Установка в Claude

Команды ниже предназначены для Claude Code. Запустите их в PowerShell из папки проекта:

```powershell
$mcp = (Resolve-Path .\practicum-mcp.cjs).Path
$node = (Get-Command node.exe).Source
claude mcp add --scope user --transport stdio practicum -- $node $mcp
claude mcp get practicum
```

В Claude Code проверьте подключение командой `/mcp` и откройте `https://practicum.yandex.ru/profile/`. Если расширение запросит доступ, выберите вкладку Практикума в текущем Chrome.

## Работа из терминала

Выполняйте команды в папке проекта:

```powershell
node .\practicum.cjs attach
node .\practicum.cjs tab-list
node .\practicum.cjs open
node .\practicum.cjs snapshot
```

Если Практикум уже есть в списке, выберите его через `tab-select <номер>`. Если расширение запросит доступ, выберите только вкладку Практикума. Команды одного сеанса запускайте из одной папки. Чтобы выбрать имя сеанса, задайте `PRACTICUM_SESSION` перед подключением. По умолчанию имя группы вкладок — `practicum`.

Для заполнения поля используйте `fill <ref> <текст>`, для нажатия кнопки — `click <ref>`. Берите `ref` из свежего снимка страницы. Перед сохранением проверьте курс, поле и адресата, если он есть. Затем проверьте результат в кабинете.

Playwright сохраняет локальные снимки страниц и логи. Они могут содержать данные кабинета. Храните их локально и не включайте в коммиты.

Исходные инструменты: [Playwright MCP](https://github.com/microsoft/playwright-mcp) и [Playwright CLI](https://github.com/microsoft/playwright-cli).
