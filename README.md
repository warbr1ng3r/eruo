# Eruo

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/readme-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/brand/readme-light.svg">
  <img alt="Логотип Eruo" src="docs/assets/brand/readme-light.svg" width="320" height="80">
</picture>

Два скилла в формате [Agent Skills](https://agentskills.io/) для исследования
открытых задач, хакатонов и соревнований.
Достаточно передать условия. Eruo разбирает критерии, изучает источники,
сравнивает подходы и после твоего выбора собирает проверяемый план.

## Установка

Из папки своего проекта запусти команду и выбери свой агент. Например,
Claude Code, Codex, Cursor или OpenCode. Для установщика нужны Node.js
22.20 или новее и Git.

```sh
npx skills@1.11.0 add warbr1ng3r/eruo --skill eruo-explore eruo-strategy --copy
```

Для установки во все проекты добавь `-g`. При ручной установке скопируй
обе папки из [skills](skills) в каталог скиллов своего агента. Папки должны
лежать рядом. Полный сценарий требует веб-поиска и доступа к чтению и записи
файлов в рабочем проекте.

## Запуск

> Используй eruo-strategy. Исследуй соревнование по этим условиям: [ссылка или текст].
> Покажи выводы и предложи разные варианты.

[Eruo Explore](skills/eruo-explore/SKILL.md) ведёт подробную базу
`evidence.md` с источниками, устойчивыми якорями и контрпримерами. Выводы
для тебя он сохраняет в `dossier.md` и показывает в чате. Explore можно
вызвать отдельно по имени `eruo-explore`.

[Eruo Strategy](skills/eruo-strategy/SKILL.md) запускает оба этапа одним
запросом и сравнивает варианты по базе исследования. Можешь выбрать подход,
сочетать несколько идей или предложить свою. После выбора Strategy
создаёт `plan.md` и обновляет его по результатам проверок.

Чтобы дополнить исследование в том же чате, напиши обычной фразой,
например «Найди ещё кейсы, где победил подход без ML, и обнови сравнение».

## Пример

В [кейсе The WebMCP Challenge](research/webmcp-challenge-2026-open-web/dossier.md)
можно пройти путь от [базы источников](research/webmcp-challenge-2026-open-web/evidence.md)
и [живого плана](research/webmcp-challenge-2026-open-web/plan.md)
до [локального прототипа](research/webmcp-challenge-2026-open-web/prototype/index.html)
и [результатов контрольной проверки](research/webmcp-challenge-2026-open-web/check-04.md).
