
import json
import re
import os
import html
import calendar
import time
import hashlib

from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from urllib.parse import urlparse, urlunparse
from urllib.request import Request, urlopen

import feedparser


OUTPUT_FILE = "daily-content.json"
MAX_ITEMS = 12
MAX_AGE_DAYS = 7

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


BOILERPLATE = [
    "skip to content",
    "skip to main content",
    "today's apod archive",
    "astronomy picture of the day",
    "discover the cosmos",
    "search this site",
    "menu",
    "navigation",
    "read more",
    "related articles",
    "share this article",
    "sign up for",
    "subscribe to",
    "advertisement",
    "cookie policy",
    "privacy policy"
]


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


def normalize_source_url(value):
    """
    Removes fragments and common tracking parameters.
    Keeps the actual publisher article URL.
    """

    value = valid_url(value)

    if not value:
        return ""

    try:
        parsed = urlparse(value)

        tracking = {
            "utm_source",
            "utm_medium",
            "utm_campaign",
            "utm_term",
            "utm_content",
            "fbclid",
            "gclid"
        }

        query_parts = []

        for part in parsed.query.split("&"):
            if not part:
                continue

            key = part.split("=", 1)[0].lower()

            if key not in tracking:
                query_parts.append(part)

        return urlunparse((
            parsed.scheme.lower(),
            parsed.netloc.lower(),
            parsed.path.rstrip("/"),
            parsed.params,
            "&".join(query_parts),
            ""
        ))

    except Exception:
        return value


def create_story_id(source_url):
    """
    Stable ID based on normalized publisher URL.
    Same URL always produces the same ID.
    """

    normalized = normalize_source_url(source_url)

    digest = hashlib.sha256(
        normalized.encode("utf-8")
    ).hexdigest()[:16]

    return "vyro-" + digest


def clean_text(value):
    value = html.unescape(str(value or ""))
    value = re.sub(r"<[^>]+>", " ", value)
    value = re.sub(r"https?://\S+", "", value)
    value = re.sub(r"\s+", " ", value)
    return value.strip()


def is_useful_summary(value):
    if not value:
        return False

    text = value.lower()

    if len(value) < 65:
        return False

    if any(word in text for word in BOILERPLATE):
        return False

    repeated = [
        "home home",
        "news news",
        "search search",
        "apod apod",
        "menu menu"
    ]

    if any(word in text for word in repeated):
        return False

    return True


class RSSExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.images = []
        self.skip_depth = 0
        self.skip_tags = []

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        attrs = dict(attrs)

        if tag in ("script", "style", "nav", "header", "footer"):
            self.skip_tags.append(tag)
            self.skip_depth += 1

        if tag == "img":
            image = valid_url(attrs.get("src"))

            if image:
                self.images.append(image)

    def handle_endtag(self, tag):
        tag = tag.lower()

        if tag in self.skip_tags:
            self.skip_tags.remove(tag)
            self.skip_depth = max(0, self.skip_depth - 1)

    def handle_data(self, data):
        if self.skip_depth:
            return

        text = clean_text(data)

        if text:
            self.parts.append(text)


class MetadataExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.description = ""
        self.title = ""
        self.og_image = ""
        self.inside_title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)

        if tag.lower() == "meta":
            name = (
                attrs.get("property")
                or attrs.get("name")
                or ""
            ).lower()

            content = clean_text(attrs.get("content", ""))

            if name in (
                "og:description",
                "twitter:description",
                "description"
            ):
                if content and not self.description:
                    self.description = content

            if name == "og:image" and not self.og_image:
                self.og_image = valid_url(attrs.get("content"))

        if tag.lower() == "title":
            self.inside_title = True

    def handle_data(self, data):
        if self.inside_title and not self.title:
            self.title = clean_text(data)

    def handle_endtag(self, tag):
        if tag.lower() == "title":
            self.inside_title = False


def clean_html(value):
    parser = RSSExtractor()

    try:
        parser.feed(value or "")
    except Exception:
        pass

    text = " ".join(parser.parts)
    text = re.sub(r"\s+", " ", text).strip()

    return text, parser.images


def get_page_metadata(url):
    """
    Reads public page metadata only.
    Does not copy the full publisher article.
    """

    request = Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; VYROBot/1.0)"
        }
    )

    try:
        with urlopen(request, timeout=8) as response:
            content_type = response.headers.get("Content-Type", "")

            if "text/html" not in content_type.lower():
                return "", ""

            raw = response.read(400000)
            page = raw.decode("utf-8", errors="ignore")

        parser = MetadataExtractor()
        parser.feed(page)

        return parser.description, parser.og_image

    except Exception as error:
        print("Metadata unavailable:", error)
        return "", ""


def extract_summary(entry, source_url):
    raw_summary = (
        entry.get("summary")
        or entry.get("description")
        or ""
    )

    summary, images = clean_html(raw_summary)

    if is_useful_summary(summary):
        return summary[:500].strip(), images

    metadata, _ = get_page_metadata(source_url)

    metadata = clean_text(metadata)

    if is_useful_summary(metadata):
        return metadata[:500].strip(), images

    return (
        "Explore this development through VYRO's editorial overview "
        "and consult the original publisher for the complete report.",
        images
    )


def extract_image(entry, html_images, source_url):
    for field in ("media_thumbnail", "media_content"):
        media = entry.get(field, [])

        if isinstance(media, dict):
            media = [media]

        for item in media:
            if isinstance(item, dict):
                image = valid_url(item.get("url"))

                if image:
                    return image

    for enclosure in entry.get("enclosures", []):
        image = valid_url(
            enclosure.get("href") or enclosure.get("url")
        )

        if image:
            return image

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


def get_source_name(url):
    try:
        domain = urlparse(url).netloc.lower()
        return domain.replace("www.", "")
    except Exception:
        return "Public source"


def collect_items():
    collected = []
    seen = set()

    cutoff = datetime.now(timezone.utc) - timedelta(
        days=MAX_AGE_DAYS
    )

    for feed in FEEDS:
        print("Reading:", feed["url"])

        try:
            parsed_feed = feedparser.parse(feed["url"])

            if parsed_feed.bozo and not parsed_feed.entries:
                print("Feed unavailable:", feed["url"])
                continue

            for entry in parsed_feed.entries:
                title = clean_text(entry.get("title", ""))
                source_url = valid_url(entry.get("link"))

                if not title or not source_url:
                    continue

                normalized_url = normalize_source_url(source_url)

                if normalized_url in seen:
                    continue

                published = extract_date(entry)

                if published is None or published < cutoff:
                    continue

                summary, html_images = extract_summary(
                    entry,
                    source_url
                )

                image = extract_image(
                    entry,
                    html_images,
                    source_url
                )

                story = {
                    "id": create_story_id(source_url),
                    "title": title[:200],
                    "category": feed["category"],
                    "summary": summary,
                    "date": published.isoformat(),
                    "source": get_source_name(source_url),
                    "source_url": source_url,
                    "image_url": image
                }

                collected.append(story)
                seen.add(normalized_url)

                time.sleep(0.15)

        except Exception as error:
            print("Feed error:", feed["url"], error)

    collected.sort(
        key=lambda item: item["date"],
        reverse=True
    )

    return collected[:MAX_ITEMS]


def main():
    items = collect_items()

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

    print("VYRO Daily Content updated.")
    print("Stories collected:", len(items))


if __name__ == "__main__":
    main()
