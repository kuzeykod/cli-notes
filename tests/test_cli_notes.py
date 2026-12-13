#!/usr/bin/env python3
"""Unit tests for cli_notes. Run: python -m unittest discover -s tests -v"""
import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import cli_notes  # noqa: E402


class CliNotesTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.db = Path(self.tmp.name) / "notes.json"
        self._orig_db = cli_notes.DB
        cli_notes.DB = self.db

    def tearDown(self):
        cli_notes.DB = self._orig_db
        self.tmp.cleanup()

    def run_cli(self, *argv):
        out = io.StringIO()
        old_argv = sys.argv
        sys.argv = ["cli-notes", *argv]
        try:
            with contextlib.redirect_stdout(out):
                cli_notes.main()
        finally:
            sys.argv = old_argv
        return out.getvalue()

    def notes(self):
        return json.loads(self.db.read_text(encoding="utf-8"))

    def test_add_and_list(self):
        self.run_cli("add", "toplanti", "notu", "--tags", "is,hafta")
        self.assertEqual(len(self.notes()), 1)
        n = self.notes()[0]
        self.assertEqual(n["text"], "toplanti notu")
        self.assertEqual(n["tags"], ["is", "hafta"])
        out = self.run_cli("list")
        self.assertIn("toplanti notu", out)

    def test_search_by_text_and_tag(self):
        self.run_cli("add", "süt al", "--tags", "ev")
        self.run_cli("add", "rapor yaz", "--tags", "is")
        self.assertIn("süt al", self.run_cli("search", "süt"))
        self.assertIn("süt al", self.run_cli("search", "ev"))
        self.assertIn("sonuc yok", self.run_cli("search", "yokboyle"))

    def test_delete_existing_and_missing(self):
        self.run_cli("add", "silinecek")
        nid = self.notes()[0]["id"]
        self.assertIn("silindi", self.run_cli("delete", str(nid)))
        self.assertEqual(self.notes(), [])
        self.assertIn("bulunamadi", self.run_cli("delete", str(nid)))

    def test_edit_updates_text_and_tags(self):
        self.run_cli("add", "eski metin", "--tags", "a,b")
        nid = self.notes()[0]["id"]
        self.run_cli("edit", str(nid), "yeni", "metin", "--tags", "c")
        n = self.notes()[0]
        self.assertEqual(n["text"], "yeni metin")
        self.assertEqual(n["tags"], ["c"])
        self.assertIn("bulunamadi", self.run_cli("edit", "999999", "x"))

    def test_stats_counts_notes_and_tags(self):
        self.run_cli("add", "biri", "--tags", "x,y")
        self.run_cli("add", "digeri", "--tags", "x")
        out = self.run_cli("stats")
        self.assertIn("toplam not: 2", out)
        self.assertIn("#x: 2", out)
        self.assertIn("#y: 1", out)

    def test_empty_db_behaves(self):
        self.assertEqual(self.run_cli("list"), "")
        self.assertIn("sonuc yok", self.run_cli("search", "hic"))


if __name__ == "__main__":
    unittest.main()
