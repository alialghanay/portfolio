#!/usr/bin/env python3
"""Collect a University of Tripoli programme and all its course pages.

    python3 scripts/collect_uot_program.py

The site refuses direct downloads, so this opens each page in a Safari window
and reads its source. If the site shows a "verify you are human" check, complete
it yourself in that window and the script carries on. It never solves or skips
the check, and it stops if the site blocks access.

Progress is saved after every page; run it again to continue. macOS only, no
packages needed.
"""
import argparse
import html
import json
import re
import subprocess
import sys
import time
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urljoin, urlsplit, urlunsplit

HOST = "uot.edu.ly"
LANGS = ("en", "ar")
DEFAULT_OUT = Path(__file__).resolve().parent.parent / "docs" / "uot-program.json"

LINK = re.compile(r"""[^\s"'<>()]*moduledescription\.php\?[^\s"'<>()]+""", re.I)
BUTTON = re.compile(r"""<[^<>]*\bdata-mid=[^<>]*>""", re.I)
DATA = re.compile(r"""\bdata-(url|pid|mid)\s*=\s*["']([^"']*)["']""", re.I)
CHECK = re.compile(r"<title>\s*Just a moment|_cf_chl_opt", re.I)
BLOCKED = re.compile(r"Sorry, you have been blocked|<title>\s*Access denied", re.I)


class Stop(Exception):
    """The run cannot continue; everything saved so far is kept."""


class Safari:
    """One Safari window, driven through AppleScript."""

    def __init__(self):
        self.window = self._run(
            'tell application "Safari"\n'
            "activate\n"
            'make new document with properties {URL:"about:blank"}\n'
            "return id of front window\n"
            "end tell"
        )

    @staticmethod
    def _run(body, *args):
        script = "on run argv\n" + body + "\nend run"
        try:
            done = subprocess.run(
                ["osascript", "-e", script, *args],
                capture_output=True, encoding="utf-8", errors="replace", timeout=60,
            )
        except subprocess.TimeoutExpired:
            raise Stop("Safari did not answer. Look for a permission prompt, then run this again.")
        if done.returncode:
            error = done.stderr.strip()
            if "-1743" in error:
                raise Stop(
                    "macOS blocked control of Safari. Allow it in System Settings > "
                    "Privacy & Security > Automation, then run this again."
                )
            raise Stop("Safari error (was the window closed?): " + error)
        return done.stdout.rstrip("\n")

    def go(self, url):
        self._run(
            'tell application "Safari" to set URL of current tab of '
            "window id ((item 1 of argv) as integer) to (item 2 of argv)",
            self.window, url,
        )

    def source(self):
        return self._run(
            'tell application "Safari" to return source of current tab of '
            "window id ((item 1 of argv) as integer)",
            self.window,
        )


def with_lang(url, lang):
    parts = urlsplit(url)
    query = [(k, v) for k, v in parse_qsl(parts.query) if k != "lang"] + [("lang", lang)]
    return urlunsplit(("https", HOST, parts.path, urlencode(query), ""))


def course_links(source, base, program, lang):
    """Course pages of this programme.

    The programme page has no plain links: each "Read more" button carries the
    address, programme and course code in data-url, data-pid and data-mid.
    """
    found = {}
    raws = LINK.findall(html.unescape(source))
    for tag in BUTTON.findall(source):
        data = {name.lower(): html.unescape(value).strip() for name, value in DATA.findall(tag)}
        if data.get("url") and data.get("mid"):
            query = {"module": data["mid"], "program": data.get("pid") or program}
            raws.append(data["url"] + "?" + urlencode(query))
    for raw in raws:
        url = urljoin(base, raw)
        parts = urlsplit(url)
        query = dict(parse_qsl(parts.query))
        code = query.get("module", "").strip()
        host = parts.hostname or ""
        if not code or query.get("program", program) != program:
            continue
        if host != HOST and not host.endswith("." + HOST):
            continue
        key = "{}:{}".format(lang, code.upper())
        found.setdefault(key, {"key": key, "code": code, "lang": lang, "url": with_lang(url, lang)})
    return list(found.values())


def read_page(browser, url, timeout=45, human_timeout=300, poll=1.0):
    """Load `url` and return its source once it has changed and settled."""
    before = browser.source()
    browser.go(url)
    deadline = time.monotonic() + timeout
    last, asked = None, False
    while time.monotonic() < deadline:
        time.sleep(poll)
        source = browser.source()
        if BLOCKED.search(source):
            raise Stop("The site blocked access to " + url)
        if CHECK.search(source):
            if not asked:
                asked = True
                deadline = time.monotonic() + human_timeout
                print("  The site wants to check you are human. Please complete it in Safari.")
            continue
        if source != before and source == last and "</html>" in source.lower():
            return source
        last = source
    if asked:
        raise Stop("The human check was not completed for " + url)
    return None


def save(out, data):
    out.parent.mkdir(parents=True, exist_ok=True)
    temp = out.with_suffix(".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    temp.replace(out)


def collect(browser, program, out, delay=1.5, max_pages=400, **timing):
    pages = {}
    if out.exists():
        old = json.loads(out.read_text(encoding="utf-8"))
        if old.get("programId") != program:
            raise Stop("{} holds a different programme; use --out.".format(out))
        pages = {page["key"]: page for page in old["pages"]}
        print("Continuing: {} pages already saved.".format(len(pages)))

    start = "https://{}/it/programdetails.php?id={}".format(HOST, program)
    queue = [
        {"key": lang + ":program", "code": None, "lang": lang, "url": with_lang(start, lang)}
        for lang in LANGS
    ]
    seen = {item["key"] for item in queue}
    failed, stopped = [], None

    while queue:
        item = queue[0]
        if item["key"] not in pages:
            if len(pages) >= max_pages:
                stopped = "Reached the {}-page limit".format(max_pages)
                break
            try:
                source = read_page(browser, item["url"], **timing)
            except Stop as error:
                stopped = str(error)
                break
            except KeyboardInterrupt:
                stopped = "Stopped by you"
                break
            if source is None:
                failed.append(item)
                print("  Did not load: " + item["key"])
            else:
                pages[item["key"]] = dict(item, html=source)
                save(out, {"programId": program, "complete": False, "pages": list(pages.values())})
                print("Saved {} ({} waiting)".format(item["key"], len(queue) - 1))
            time.sleep(delay)
        queue.pop(0)
        if item["key"] in pages:
            for link in course_links(pages[item["key"]]["html"], item["url"], program, item["lang"]):
                if link["key"] not in seen:
                    seen.add(link["key"])
                    queue.append(link)

    data = {
        "programId": program,
        "complete": not stopped and not failed,
        "stopped": stopped,
        "failed": failed,
        "notVisited": queue,
        "pages": list(pages.values()),
    }
    if pages:
        save(out, data)
    return data


def main():
    parser = argparse.ArgumentParser(description="Collect a University of Tripoli programme.")
    parser.add_argument("--program", default="2", help="programme id from the page address")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = parser.parse_args()
    if sys.platform != "darwin":
        sys.exit("This script needs macOS and Safari.")
    try:
        data = collect(Safari(), args.program, args.out)
    except Stop as error:
        sys.exit(str(error))

    count = {lang: sum(1 for p in data["pages"] if p["code"] and p["lang"] == lang) for lang in LANGS}
    print("\nDone. English courses: {en}, Arabic courses: {ar}".format(**count)
          + ", failed: {}".format(len(data["failed"])))
    if data["stopped"]:
        print("Stopped early: {}\nRun it again to continue.".format(data["stopped"]))
    if data["pages"]:
        print("File: {}".format(args.out))
        if not any(count.values()):
            print("No course links were found, but the file is still useful for checking the page.")


if __name__ == "__main__":
    main()
