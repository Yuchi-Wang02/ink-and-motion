"""Repeat the published mouse-return regression on the three frozen ferry tickets."""
from pathlib import Path
import argparse

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1] / "docs" / "field-test"
EARLY = ("18:00–19:00", "8", "3", "+5")
LATE = ("19:00–20:00", "2", "9", "−7")
CASES = [
    ("v011-ticket.html", "#tab", LATE, EARLY),
    ("v020-ticket.html", ".mount", LATE, EARLY),
    ("v020-final-ticket.html", ".tab", EARLY, LATE),
]


def reading(page):
    return tuple(page.locator(f"#{field}").inner_text() for field in ("hour", "arr", "dep", "net"))


def replay(browser, filename, selector, expected_return, expected_click):
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    try:
        page.goto((ROOT / filename).as_uri())
        grip = page.locator(selector)
        grip.wait_for()
        rect = grip.bounding_box()
        x = rect["x"] + rect["width"] / 2
        y = rect["y"] + rect["height"] / 2
        if reading(page) != EARLY:
            raise AssertionError(f"{filename}: unexpected initial record")
        cdp = page.context.new_cdp_session(page)
        cdp.send("Input.dispatchMouseEvent", {"type": "mouseMoved", "x": x, "y": y})
        held = {"button": "left", "buttons": 1, "y": y}
        cdp.send("Input.dispatchMouseEvent", {**held, "type": "mousePressed", "clickCount": 1, "x": x})
        for offset in (18, 48, 85, 48, 20, 2):
            cdp.send("Input.dispatchMouseEvent", {**held, "type": "mouseMoved", "x": x + offset})
        cdp.send("Input.dispatchMouseEvent", {
            "type": "mouseReleased", "button": "left", "buttons": 0, "clickCount": 1, "x": x + 2, "y": y,
        })
        after_return = reading(page)
        grip.click()
        after_click = reading(page)
        print(f"{filename}: returned {after_return}, next click {after_click}")
        if (after_return, after_click) != (expected_return, expected_click):
            raise AssertionError(f"{filename}: does not reproduce the field report")
    finally:
        page.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser-path", help="Use a local Chrome/Chromium executable.")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.browser_path)
        try:
            for case in CASES:
                replay(browser, *case)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
