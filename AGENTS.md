# Agents

A tiny calculator: `src/calculator.js` holds the operations, `public/` the page that uses them,
`server.js` serves both. There are no dependencies; keep it that way.

- Test with `npm test` (node --test, tests in `test/`); every operation has tests.
- Check syntax with `npm run lint`.
- Run with `npm start`, then open http://localhost:3000.

## Software factory

Issues labeled `factory` are built by the software factory, a GitHub Actions pipeline of
Copilot agents (intake, spec, build, review, approve) and deterministic workflows (router,
gate, merge). Its settings are in `.github/factory/config.json`, its state and reports on
the `factory-state` branch. The `factory-operator` skill explains how to read a job and
steer it with `/factory` commands. Factory pull requests must not change `.github/`.
