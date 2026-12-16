<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/readme-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/brand/readme-light.svg">
  <img alt="Логотип Eruo" src="docs/assets/brand/readme-light.svg" width="320" height="80">
</picture>

Eruo помогает агенту исследовать открытые задачи, хакатоны и соревнования.
Он читает условия, изучает теорию, практические примеры и решения прошлых
победителей, затем сравнивает подходы по критериям задачи. Когда вы выбираете
направление, он составляет план и обновляет его по результатам проверок.

[English version](README.md) · [Agent Skills](https://agentskills.io/)

## Начать

Выполните команду в терминале и выберите свой агент, если установщик
предложит. Для установки нужны Node.js 22.20 или новее и Git.
Флаг `-g` устанавливает скиллы для работы во всех проектах.

```sh
npx skills@1.11.0 add warbr1ng3r/eruo -g --skill eruo-explore eruo-strategy --copy
```

Откройте проект, в котором нужно сохранить исследование. Попробуйте такой запрос.

> Используй eruo-strategy. Исследуй это соревнование и предложи несколько подходов.
> Вот условия: [ссылка или текст].

Для отдельного исследования вызовите `eruo-explore`. Установка в один проект,
ручная установка, обновление и удаление описаны в
[руководстве по установке](docs/INSTALLATION_ru.md).

## Работа с проектом

[Eruo Explore](skills/eruo-explore/SKILL.md) сохраняет подробные находки и
источники в `evidence.md`, а понятную выжимку записывает в `dossier.md`.
Дополнить исследование можно обычной фразой, например «Найди ещё
соревнования, в которых победил более простой подход».

[Eruo Strategy](skills/eruo-strategy/SKILL.md) сравнивает варианты по базе
исследования. Выберите один из них, объедините несколько идей или
предложите свою. Strategy записывает выбор в `plan.md` и обновляет
следующие шаги по мере прохождения и провала проверок.

В [примере The WebMCP Challenge](docs/examples/webmcp-challenge-2026-open-web/dossier.md)
можно открыть [базу источников](docs/examples/webmcp-challenge-2026-open-web/evidence.md),
[план](docs/examples/webmcp-challenge-2026-open-web/plan.md) и
[результаты проверок в браузере](docs/examples/webmcp-challenge-2026-open-web/check-04.md).

## Возможности и ограничения проверок

Агенту нужен доступ к веб-поиску, чтению и записи файлов проекта.
Установка проверена для Claude Code, Codex, Cursor и OpenCode.
Полный сценарий от исследования до плана пройден в Codex.
