
import json
import re
import os
import html
import calendar
import time
import hashlib

from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from urllib.parse import urlparse, urlunparse, parse_qsl, urlencode
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

import feedparser


# ==========================================
# VYRO DAILY INTELLIGENCE CONFIGURATION
# ==========================================

OUTPUT_FILE = "daily-content.json"

MAX_ITEMS = 12
MAX_AGE_DAYS = 7

REQUEST_TIMEOUT = 20
MAX_PAGE_BYTES = 500000

USER_AGENT = (
    "Mozilla/5.0 (compatible; VYROBot/2.1; "
    "+https://gamingsss-hub.github.io/the-internet-hub/)"
)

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

TRACKING_PARAMS = {
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "fbclid",
    "gclid"
}

BOILERPLATE = [
    "skip to content",
    "skip to main content",
    "today's apod archive",
    "apod science apod",
    "astronomy picture of the day",
    "discover the cosmos",
    "search this site",
    "search apod",
    "apod calendar",
    "submissions",
    "education about discuss",
    "rss education",
    "related articles",
    "share this article",
    "cookie policy",
    "privacy policy"
]


# ==========================================
# URL UTILITIES
# ==========================================

def valid_url(value):
    if not value:
        return ""

    try:
        value = html.unescape(str(value).strip())
        parsed = urlparse(value)

        if (
            parsed.scheme.lower() in ("http", "https")
            and parsed.netloc
        ):
            return value

    except Exception:
        pass

    return ""


def normalize_source_url(value):
    value = valid_url(value)

    if not value:
        return ""

    try:
        parsed = urlparse(value)

        query = [
            (key, val)
            for key, val in parse_qsl(
                parsed.query,
                keep_blank_values=True
            )
            if key.lower() not in TRACKING_PARAMS
        ]

        return urlunparse((
            parsed.scheme.lower(),
            parsed.netloc.lower(),
            parsed.path.rstrip("/"),
            parsed.params,
            urlencode(query),
            ""
        ))

    except Exception:
        return value


def create_story_id(source_url):
    normalized = normalize_source_url(source_url)

    digest = hashlib.sha256(
        normalized.encode("utf-8")
    ).hexdigest()[:16]

    return "vyro-" + digest


# ==========================================
# TEXT CLEANING
# ==========================================

def clean_text(value):
    value = html.unescape(str(value or ""))
    value = re.sub(r"<[^>]+>", " ", value)
    value = re.sub(r"https?://\S+", "", value)
    value = re.sub(r"\s+", " ", value)

    return value.strip()


def remove_boilerplate(value):
    text = clean_text(value)

    # Remove APOD navigation prefix where possible.
    marker = "discover the cosmos!"

    if marker in text.lower():
        index = text.lower().find(marker)
        text = text[index + len(marker):].strip()

    for phrase in BOILERPLATE:
        text = re.sub(
            re.escape(phrase),
            " ",
            text,
            flags=re.IGNORECASE
        )

    text = re.sub(r"\s+", " ", text)

    return text.strip()


def is_useful_summary(value):
    if not value or len(value) < 65:
        return False

    text = value.lower()

    bad_patterns = [
        "apod archive",
        "search apod",
        "skip to content",
        "cookie policy",
        "privacy policy",
        "menu navigation",
        "today's apod",
        "apod apod"
    ]

    if any(pattern in text for pattern in bad_patterns):
        return False

    repeated = [
        "home home",
        "news news",
        "search search",
        "menu menu"
    ]

    if any(pattern in text for pattern in repeated):
        return False

    return True


# ==========================================
# RSS HTML IMAGE EXTRACTOR
# ==========================================

class RSSExtractor(HTMLParser):

    def __init__(self):
        super().__init__()

        self.parts = []
        self.images = []
        self.skip_tags = []

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        attrs = dict(attrs)

        if tag in (
            "script",
            "style",
            "nav",
            "header",
            "footer",
            "noscript",
            "svg",
            "form"
        ):
            self.skip_tags.append(tag)

        if tag == "img":

            image = (
                attrs.get("src")
                or attrs.get("data-src")
                or attrs.get("data-original")
            )

            image = valid_url(image)

            if image:
                self.images.append(image)

            srcset = attrs.get("srcset", "")

            if srcset:
                first = (
                    srcset.split(",")[0]
                    .strip()
                    .split(" ")[0]
                )

                first = valid_url(first)

                if first:
                    self.images.append(first)

    def handle_endtag(self, tag):
        tag = tag.lower()

        if tag in self.skip_tags:
            index = len(self.skip_tags) - 1 - self.skip_tags[::-1].index(tag)
            self.skip_tags.pop(index)

    def handle_data(self, data):
        if self.skip_tags:
            return

        text = clean_text(data)

        if text:
            self.parts.append(text)


def clean_html(value):
    parser = RSSExtractor()

    try:
        parser.feed(value or "")
        parser.close()

    except Exception:
        pass

    text = " ".join(parser.parts)
    text = re.sub(r"\s+", " ", text).strip()

    return text, list(dict.fromkeys(parser.images))


# ==========================================
# PAGE METADATA EXTRACTOR
# ==========================================

class MetadataExtractor(HTMLParser):

    def __init__(self):
        super().__init__()

        self.description = ""
        self.og_image = ""
        self.twitter_image = ""

    def handle_starttag(self, tag, attrs):

        if tag.lower() != "meta":
            return

        attrs = dict(attrs)

        name = (
            attrs.get("property")
            or attrs.get("name")
            or ""
        ).lower()

        content = attrs.get("content", "")

        if name in (
            "og:description",
            "twitter:description",
            "description"
        ):
            if not self.description:
                self.description = clean_text(content)

        elif name == "og:image":
            if not self.og_image:
                self.og_image = valid_url(content)

        elif name == "twitter:image":
            if not self.twitter_image:
                self.twitter_image = valid_url(content)


def get_page_metadata(url):
    """
    Fetches public page metadata only.
    Does not download or republish complete articles.
    """

    request = Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "text/html,application/xhtml+xml"
        }
    )

    try:
        with urlopen(
            request,
            timeout=REQUEST_TIMEOUT
        ) as response:

            content_type = response.headers.get(
                "Content-Type", ""
            )

            if "text/html" not in content_type.lower():
                return "", ""

            raw = response.read(MAX_PAGE_BYTES)

            page = raw.decode(
                "utf-8",
                errors="ignore"
            )

        parser = MetadataExtractor()
        parser.feed(page)
        parser.close()

        description = remove_boilerplate(
            parser.description
        )

        image = (
            parser.og_image
            or parser.twitter_image
        )

        return description, image

    except Exception as error:
        print(
            "Metadata unavailable:",
            url,
            repr(error)
        )

        return "", ""


# ==========================================
# HTTP RSS FETCHING
# ==========================================

def fetch_feed(url):

    request = Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": (
                "application/rss+xml, "
                "application/atom+xml, "
                "application/xml, "
                "text/xml, */*"
            )
        }
    )

    try:

        with urlopen(
            request,
            timeout=REQUEST_TIMEOUT
        ) as response:

            status = response.status
            raw = response.read()

        print(
            "HTTP status:",
            status,
            "| Bytes:",
            len(raw)
        )

        if not raw:
            print("Empty feed response:", url)
            return None

        parsed = feedparser.parse(raw)

        if parsed.bozo:
            print(
                "RSS parsing warning:",
                repr(parsed.bozo_exception)
            )

        if not parsed.entries:
            print(
                "No RSS entries found:",
                url
            )

            return None

        print(
            "Feed entries available:",
            len(parsed.entries)
        )

        return parsed

    except HTTPError as error:

        print(
            "HTTP ERROR:",
            error.code,
            "|",
            url
        )

    except URLError as error:

        print(
            "NETWORK ERROR:",
            repr(error.reason),
            "|",
            url
        )

    except Exception as error:

        print(
            "RSS DOWNLOAD ERROR:",
            repr(error),
            "|",
            url
        )

    return None


# ==========================================
# IMAGE EXTRACTION
# ==========================================

def get_entry_images(entry):

    images = []

    # Media RSS fields.
    for field in (
        "media_thumbnail",
        "media_content"
    ):

        media = entry.get(field, [])

        if isinstance(media, dict):
            media = [media]

        for item in media:

            if not isinstance(item, dict):
                continue

            image_url = valid_url(
                item.get("url")
            )

            media_type = str(
                item.get("type", "")
            ).lower()

            medium = str(
                item.get("medium", "")
            ).lower()

            if image_url and (
                medium == "image"
                or media_type.startswith("image/")
                or (not medium and not media_type)
            ):

                images.append(image_url)

    # Image enclosures.
    for enclosure in entry.get("enclosures", []):

        image_url = valid_url(
            enclosure.get("href")
            or enclosure.get("url")
        )

        media_type = str(
            enclosure.get("type", "")
        ).lower()

        if image_url and (
            media_type.startswith("image/")
            or not media_type
        ):

            images.append(image_url)

    # Images inside RSS content.
    candidates = [
        entry.get("summary", ""),
        entry.get("description", "")
    ]

    for content_item in entry.get("content", []):

        if isinstance(content_item, dict):
            candidates.append(
                content_item.get("value", "")
            )

    for candidate in candidates:

        _, found_images = clean_html(candidate)

        images.extend(found_images)

    return list(dict.fromkeys(images))


# ==========================================
# STORY SUMMARY
# ==========================================

def choose_summary(entry, metadata_description):

    candidates = []

    for field in (
        "summary",
        "description"
    ):

        raw = entry.get(field, "")

        if raw:

            text, _ = clean_html(raw)

            text = remove_boilerplate(text)

            candidates.append(text)

    for candidate in candidates:

        if is_useful_summary(candidate):
            return candidate[:500].strip()

    metadata_description = remove_boilerplate(
        metadata_description
    )

    if is_useful_summary(metadata_description):
        return metadata_description[:500].strip()

    return (
        "VYRO is reviewing this development. "
        "Consult the original publisher for the "
        "complete report and additional context."
    )


# ==========================================
# DATE AND SOURCE
# ==========================================

def extract_date(entry):

    parsed = (
        entry.get("published_parsed")
        or entry.get("updated_parsed")
    )

    if parsed:

        timestamp = calendar.timegm(parsed)

        return datetime.fromtimestamp(
            timestamp,
            timezone.utc
        )

    return None


def get_source_name(url):

    try:

        domain = urlparse(url).netloc.lower()

        return domain.removeprefix("www.")

    except Exception:

        return "Public source"


# ==========================================
# COLLECT DAILY STORIES
# ==========================================

def collect_items():

    collected = []
    seen = set()

    cutoff = (
        datetime.now(timezone.utc)
        - timedelta(days=MAX_AGE_DAYS)
    )

    for feed in FEEDS:

        print("")
        print("================================")
        print("Reading:", feed["url"])
        print("================================")

        parsed_feed = fetch_feed(
            feed["url"]
        )

        if parsed_feed is None:
            continue

        for entry in parsed_feed.entries:

            title = clean_text(
                entry.get("title", "")
            )

            source_url = valid_url(
                entry.get("link")
            )

            if not title or not source_url:
                continue

            normalized_url = normalize_source_url(
                source_url
            )

            if (
                not normalized_url
                or normalized_url in seen
            ):
                continue

            published = extract_date(entry)

            if published is None:
                print(
                    "Skipping missing date:",
                    title[:60]
                )
                continue

            if published < cutoff:
                continue

            rss_images = get_entry_images(
                entry
            )

            # Fetch metadata only if needed.
            rss_summary_candidates = []

            for field in (
                "summary",
                "description"
            ):

                raw = entry.get(field, "")

                if raw:

                    summary_text, _ = clean_html(raw)

                    rss_summary_candidates.append(
                        remove_boilerplate(summary_text)
                    )

            has_good_summary = any(
                is_useful_summary(item)
                for item in rss_summary_candidates
            )

            needs_metadata = (
                not has_good_summary
                or not rss_images
            )

            metadata_description = ""
            metadata_image = ""

            if needs_metadata:

                (
                    metadata_description,
                    metadata_image
                ) = get_page_metadata(
                    source_url
                )

            summary = choose_summary(
                entry,
                metadata_description
            )

            image = (
                rss_images[0]
                if rss_images
                else valid_url(metadata_image)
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

            print(
                "ADDED:",
                title[:70],
                "| IMAGE:",
                "YES" if image else "NO"
            )

            time.sleep(0.15)

    collected.sort(
        key=lambda item: item["date"],
        reverse=True
    )

    return collected[:MAX_ITEMS]


# ==========================================
# SAVE JSON SAFELY
# ==========================================

def main():

    print("")
    print("VYRO DAILY INTELLIGENCE ENGINE")
    print("Starting collection...")
    print("")

    items = collect_items()

    if not items:

        print("")
        print("ERROR: No stories collected.")
        print(
            "Existing daily-content.json "
            "will remain unchanged."
        )

        return

    output = {
        "updated_at": datetime.now(
            timezone.utc
        ).isoformat(),

        "items": items
    }

    temp_file = OUTPUT_FILE + ".tmp"

    try:

        with open(
            temp_file,
            "w",
            encoding="utf-8"
        ) as file:

            json.dump(
                output,
                file,
                ensure_ascii=False,
                indent=2
            )

        os.replace(
            temp_file,
            OUTPUT_FILE
        )

    except Exception as error:

        print(
            "JSON SAVE ERROR:",
            repr(error)
        )

        if os.path.exists(temp_file):
            os.remove(temp_file)

        raise

    image_count = sum(
        1
        for item in items
        if item.get("image_url")
    )

    print("")
    print("================================")
    print("VYRO DAILY CONTENT UPDATED")
    print("Stories collected:", len(items))
    print("Stories with images:", image_count)
    print(
        "Stories without images:",
        len(items) - image_count
    )
    print("================================")


if __name__ == "__main__":
    main()
