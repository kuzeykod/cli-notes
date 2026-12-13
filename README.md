# cli-notes

Terminal için sıfır bağımlılıklı not tutma aracı. Python 3.8+.

## Kurulum

```bash
git clone https://github.com/kuzeykod/cli-notes.git
cd cli-notes
```

İsteğe bağlı olarak PATH'e ekleyin veya doğrudan çalıştırın:

```bash
python cli_notes.py --help
```

## Kullanım

```bash
# Not ekle
python cli_notes.py add "Toplantı notu" --tags is,hafta

# Ara
python cli_notes.py search toplantı
python cli_notes.py search hafta

# Listele
python cli_notes.py list

# Sil
python cli_notes.py delete 1712345678901
```

Notlar `~/.cli-notes.json` dosyasında saklanır; başka yere taşımak için
`CLI_NOTES_DB` ortam değişkenini kullanabilirsiniz.

## Lisans

MIT — ayrıntılar için [LICENSE](LICENSE).
