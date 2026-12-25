
import json
import re
import os
import html
import calendar
from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from urllib.parse import urlparse

import feedparser


OUTPUT_FILE = "daily-content.json"
MAX_ITEMS = 12

FEEDS = [
    {
        "url": "https://feeds.bbci.co.uk/news/technology/rss.xml",
        "category": "TECHNOLOGY"
    },
    {
        "url": "https://techcrunch.com/feed/",
        "category": "TECHNOLOGY"
    },
    {
        "url": "https://www.sciencedaily.com/rss/top/science.xml",
        "category": "SCIENCE"
    },
    {
        "url": "https://www.nasa.gov/news-release/feed/",
        "category": "SPACE"
    },
    {
        "url": "https://www.nasa.gov/feed/",
        "category": "NASA"
    }
]


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.images = []

    def handle_data(self, data):
        text = data.strip()
        if text:
            self.parts.append(text)

    def handle_starttag(self, tag, attrs):
        if tag.lower() == "img":
            attrs = dict(attrs)
            src = attrs.get("src")
            if src:
                self.images.append(src)


def clean_html(value):
    parser = TextExtractor()

    try:
        parser.feed(value or "")
    except Exception:
        pass

    text = " ".join(parser.parts)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text)

    return text.strip(), parser.images


def valid_url(value):
    if not value:
        return ""

    try:
        parsed = urlparse(str(value))

        if parsed.scheme in ("http", "https") and parsed.netloc:
            return str(value)

    except Exception:
        pass

    return ""


def extract_image(entry, html_images):
    # Publisher-provided RSS image metadata
    for field in ("media_thumbnail", "media_content"):
        media = entry.get(field, [])

        if isinstance(media, dict):
            media = [media]

        for item in media:
            if isinstance(item, dict):
                image = valid_url(item.get("url"))
                if image:
                    return image

    # RSS enclosure image
    for enclosure in entry.get("enclosures", []):
        image = valid_url(enclosure.get("href") or enclosure.get("url"))

        if image:
            return image

    # Image embedded in RSS description
    for image in html_images:
        image = valid_url(image)

        if image:
            return image

    return ""


def extract_date(entry):
    parsed = (
        entry.get("published_parsed")
        or entry.get("updated_parsed")
    )

    if parsed:
        timestamp = calendar.timegm(parsed)
        return datetime.fromtimestamp(timestamp, timezone.utc)

    return None


def collect_items():
    collected = []
    seen = set()

    cutoff = datetime.now(timezone.utc) - timedelta(days=7)

    for feed in FEEDS:
        print("Reading:", feed["url"])

        try:
            parsed_feed = feedparser.parse(feed["url"])

            if parsed_feed.bozo and not parsed_feed.entries:
                print("Feed unavailable:", feed["url"])
                continue

            for entry in parsed_feed.entries:
                title = html.unescape(
                    str(entry.get("title", "")).strip()
                )

                source_url = valid_url(entry.get("link"))

                if not title or not source_url:
                    continue

                if source_url in seen:
                    continue

                published = extract_date(entry)

                if published is None or published < cutoff:
                    continue

                raw_summary = (
                    entry.get("summary")
                    or entry.get("description")
                    or ""
                )

                summary, html_images = clean_html(raw_summary)

                if not summary:
                    summary = "Open the original source to explore this development."

                summary = summary[:280].strip()

                image = extract_image(entry, html_images)

                collected.append({
                    "title": title[:200],
                    "category": feed["category"],
                    "summary": summary,
                    "date": published.isoformat(),
                    "source_url": source_url,
                    "image_url": image
                })

                seen.add(source_url)

        except Exception as error:
            print("Feed error:", feed["url"], error)

    collected.sort(
        key=lambda item: item["date"],
        reverse=True
    )

    return collected[:MAX_ITEMS]


def main():
    items = collect_items()

    # Preserve existing content if all feeds temporarily fail.
    if not items and os.path.exists(OUTPUT_FILE):
        print("No new feed entries. Keeping existing content.")
        return

    output = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "items": items
    }

    with open(OUTPUT_FILE, "w", encoding="utf-8") as file:
        json.dump(
            output,
            file,
            ensure_ascii=False,
            indent=2
        )

    print("Daily feed updated.")
    print("Stories collected:", len(items))


if __name__ == "__main__":
    main()
