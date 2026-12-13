# Contributing to cli-notes

Thanks for your interest! cli-notes is intentionally tiny and dependency-free —
please keep it that way.

## Ground rules

- **No third-party dependencies.** The whole point of the tool is that it runs
  anywhere Python 3.8+ runs. Use only the standard library.
- **Keep the CLI simple.** One file (`cli_notes.py`), plain subcommands,
  output that is easy to grep.
- **Tests welcome.** Add cases to `tests/test_cli_notes.py` for any new
  behavior. Run them with:

  ```bash
  python -m unittest discover -s tests -v
  ```

## Workflow

1. Fork the repo and create a branch for your change.
2. Keep commits small and focused, with a clear message.
3. Make sure the test suite passes before opening a pull request.
4. Open a PR describing what changed and why. Link any related issue.

## Reporting bugs

Use the bug report template. Include your Python version, OS, the command you
ran, and what you expected vs. what happened.
