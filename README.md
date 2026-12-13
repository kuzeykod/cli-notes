# cli-notes

A tiny, dependency-free note keeper for the terminal. Python 3.8+.

## English

### Install

```bash
git clone https://github.com/kuzeykod/cli-notes.git
cd cli-notes
```

Run directly or add to PATH:

```bash
python cli_notes.py --help
```

### Usage

```bash
# Add a note
python cli_notes.py add "Meeting notes" --tags work,week

# Search by text or tag
python cli_notes.py search meeting
python cli_notes.py search work

# List all notes
python cli_notes.py list

# Edit a note (optionally retag)
python cli_notes.py edit 1712345678901 "Updated text" --tags work,urgent

# Delete a note
python cli_notes.py delete 1712345678901

# Show note and tag counts
python cli_notes.py stats
```

Notes are stored in `~/.cli-notes.json`. To keep them elsewhere, set the
`CLI_NOTES_DB` environment variable to a custom path.

## Türkçe

Terminal için sıfır bağımlılıklı not tutma aracı. Python 3.8+.

### Kurulum

```bash
git clone https://github.com/kuzeykod/cli-notes.git
cd cli-notes
```

Doğrudan çalıştırın veya PATH'e ekleyin:

```bash
python cli_notes.py --help
```

### Kullanım

```bash
# Not ekle
python cli_notes.py add "Toplantı notu" --tags is,hafta

# Ara (metin veya etikete göre)
python cli_notes.py search toplantı
python cli_notes.py search hafta

# Listele
python cli_notes.py list

# Düzenle (isteğe bağlı yeniden etiketle)
python cli_notes.py edit 1712345678901 "Yeni metin" --tags is,acil

# Sil
python cli_notes.py delete 1712345678901

# İstatistik
python cli_notes.py stats
```

Notlar `~/.cli-notes.json` dosyasında saklanır; başka yere taşımak için
`CLI_NOTES_DB` ortam değişkenini kullanabilirsiniz.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md). Tests:

```bash
python -m unittest discover -s tests -v
```

## License

MIT — see [LICENSE](LICENSE).
