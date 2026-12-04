# Domain docs

How agents read this repo's domain documentation. The repo is multi-context: one glossary per app,
plus a root glossary for terms every Our Jamaah site shares.

## Before exploring, read these

- **`GLOSSARY-MAP.md`** at the repo root, once it exists. It points at each `GLOSSARY.md`; read the
  ones relevant to the topic.
- **`docs/adr/`**: decisions that hold across the workspace.
- **`apps/<app>/docs/adr/`**: decisions for one app. `apps/masjids` records its product decisions in
  `apps/masjids/docs/decisions.md` instead.

If any of these files don't exist, proceed silently. The `domain-modeling` skill creates them when a
term or decision is actually settled.

## Layout

```
/
├── GLOSSARY-MAP.md          ← points at every glossary below
├── GLOSSARY.md              ← shared terms (Our Jamaah, project, volunteer…)
├── docs/adr/                ← workspace-wide decisions
└── apps/
    ├── main/
    │   ├── GLOSSARY.md
    │   └── docs/adr/
    └── masjids/
        ├── GLOSSARY.md
        └── docs/decisions.md
```

## Use the glossary's vocabulary

When your output names a domain concept (an issue title, a refactor proposal, a test name), use the
term as the glossary defines it, not a synonym it avoids. A missing term is a signal: either you are
inventing language the project doesn't use, or there is a real gap to settle with `domain-modeling`.

## Flag ADR conflicts

If your output contradicts an ADR, say so rather than silently overriding it:

> _Contradicts ADR-0003 (one Worker per app), but worth reopening because…_
