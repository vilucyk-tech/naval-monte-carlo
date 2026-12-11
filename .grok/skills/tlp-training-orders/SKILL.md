---
name: tlp-training-orders
description: "Generate and revise Ukrainian TLP training WARNORD, OPORD, and SMESC rapid orders. Use when planning from 5W, METT-TC, SALUTEHIM, OAKOC, uploaded files, or map images, or when continuing a saved session."
type: workflow
lifecycle: active
---

# TLP Training Orders

Генеруй навчальні WARNORD, OPORD і швидкі розпорядження SMESC за матеріалами Сил ТрО. Перед новою генерацією перевір збережену сесію. Якщо вона є — прав лише змінені розділи, решту бери зі сховища.

## Коли використовувати

- Запит на WARNORD, OPORD, SMESC, швидке бойове розпорядження або чернетку планування за TLP.
- Є 5W, METT-TC, тип операції або рівень підрозділу.
- Завантажено PDF, текст чи зображення карти.
- Користувач просить продовжити, уточнити або не генерувати спочатку.

## Сховище проміжних результатів

Скрипт: `scripts/session_store.py`.  
Корінь: `/workspace/artifacts/tlp-sessions`.  
Розділи: `five_w`, `mett_tc`, `salutehim`, `oakoc`, `files`, `images`, `warnord`, `opord`, `smesc`, `notes`.

1. Запитай останню сесію:

```bash
python3 /workspace/.grok/skills/tlp-training-orders/scripts/session_store.py latest
```

2. Якщо сесії немає — створи slug із завдання (латиниця, дефіси):

```bash
python3 /workspace/.grok/skills/tlp-training-orders/scripts/session_store.py init --id raid-vzvod-0400 --title "Рейд взводу"
```

3. Після кожного завершеного блоку збережи його. JSON — без `--raw`, текст наказу — з `--raw`:

```bash
python3 /workspace/.grok/skills/tlp-training-orders/scripts/session_store.py put --id raid-vzvod-0400 --section five_w --json '{"who":"...","what":"...","where":"...","when":"...","why":"..."}'
python3 /workspace/.grok/skills/tlp-training-orders/scripts/session_store.py put --id raid-vzvod-0400 --section opord --raw <<'EOF'
...текст...
EOF
```

4. Перед правкою завантаж розділ і не переписуй незмінне:

```bash
python3 /workspace/.grok/skills/tlp-training-orders/scripts/session_store.py load --id raid-vzvod-0400 --section opord
```

5. Нова сесія лише якщо користувач явно просить новий наказ. Інакше продовжуй `latest`.

## Вхід

Збери або візьми зі сесії: 5W, тип операції, рівень (відділення / взвод / рота / група), METT-TC, медичний акцент. Бракує даних — не більше 2–3 конкретних питань.

## Файли і зображення

- PDF: `pdf_browse` / `pdf_search`. Текст: `read_file`. Зображення карти: `view_image`.
- З карти бери лише видиме для OAKOC. Не вигадуй позначки.
- Збережи витяг у `files` або `images`. Повідом, що саме використано.

## WARNORD

П'ять пунктів: противник, завдання, час готовності, об'єкт і цілі, заходи підготовки. Коротко, українською. Збережи в `warnord`.

## OPORD

П'ять частин: Ситуація, Завдання (5W), Виконання, Забезпечення (медицина і CASEVAC лише якщо релевантно), Управління та зв'язок. Текст як послідовна історія, без канцелярських повторів. Збережи цілий текст у `opord`, аналіз — в окремі розділи.

Структура і словник задач: `references/tlp-structure.md`.

## SMESC

Якщо просять швидке бойове розпорядження або SMESC — не розгортай повний OPORD. П'ять коротких блоків українською:

1. Обстановка: противник, свої поруч, вплив місцевості й погоди.
2. Завдання: одне речення — хто, що, де, коли, навіщо.
3. Виконання: концепція, групи, вогонь, орієнтири, сигнал початку, евакуація поранених.
4. Забезпечення: боєприпаси, пункт збору поранених, маршрут евакуації, транспорт; вода і їжа лише для довгої дії.
5. Управління та зв'язок: командир і наступник, позивні, основний і резервний канал, пароль і сигнал.

Збережи текст у `smesc`. Деталі й зразки: `references/smesc.md`. На карті секторів використовуй лише видимі номери.

## Правка без повторної генерації

1. Завантаж сесію.
2. Зміни лише названий розділ або нові дані з файлу чи зображення.
3. Незмінені абзаци залиш дослівно.
4. Запиши оновлений розділ тим самим `put`.
5. У відповіді назви id сесії і перелік оновлених розділів.
