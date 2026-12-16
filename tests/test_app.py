"""Smoke tests: open the app in a headless browser and check that it works.

Run them with `pytest`. They serve the web/ folder locally, so they test the same files
GitHub Pages publishes.
"""

import base64
import functools
import http.server
import threading
from pathlib import Path

import pytest
from playwright.sync_api import expect

WEB = Path(__file__).parent.parent / "web"
MAP_TILE = base64.b64decode("R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=")
@pytest.fixture(scope="session")
def url():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=WEB)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{server.server_port}/"
    server.shutdown()


# Opens the app and fails the test if the browser console shows any error.
@pytest.fixture
def app(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: msg.type == "error" and errors.append(msg.text))
    page.route(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/**",
        lambda route: route.fulfill(status=200, content_type="image/gif", body=MAP_TILE),
    )
    page.goto(url)
    expect(page.locator("#map .leaflet-control-zoom")).to_be_visible()
    yield page
    assert errors == []


def test_shows_all_trail_stops_and_documented_map_locations(app):
    expect(app.locator(".tree-row")).to_have_count(25)
    expect(app.locator("#map .tree-map-icon")).to_have_count(26)
    expect(app.locator("#map-count")).to_contain_text("25 located stops")
    expect(app.locator('#map .leaflet-marker-icon[title*="user-provided coordinates" i]')).to_have_count(25)
    expect(app.locator("#unplaced-stops .unplaced-stop")).to_have_count(0)


def test_esri_satellite_map_works_without_an_api_key(app):
    expect(app.locator("#map-status")).to_be_hidden()
    expect(app.locator("#map-provider-status")).to_have_text("Satellite imagery ready")
    expect(app.locator("#map")).to_have_attribute("data-zoom", "16")


def test_map_zoom_is_interactive(app):
    app.locator(".leaflet-control-zoom-in").click()
    expect(app.locator("#map")).to_have_attribute("data-zoom", "17")


def test_search_and_selection_show_tree_details(app):
    app.locator("#search").fill("ginkgo")
    expect(app.locator(".tree-row")).to_have_count(1)
    expect(app.locator("#tree-detail .detail-title")).to_have_text("Maidenhair Tree")

    app.locator("#search").fill("")
    app.locator(".tree-row").filter(has_text="Port Orford Cedar").click()
    expect(app.locator("#tree-detail")).to_contain_text("Beside Strawberry Creek")

    app.locator(".tree-row").filter(has_text="American Sweetgum").click()
    expect(app.locator("#tree-detail .detail-title")).to_have_text("American Sweetgum")
    expect(app.locator("#tree-detail")).to_contain_text("User-provided coordinates")


def test_location_filter_shows_only_stops_with_mapped_locations(app):
    app.select_option("#location-filter", "located")
    expect(app.locator(".tree-row")).to_have_count(25)
    expect(app.locator("#map .tree-map-icon")).to_have_count(26)
    expect(app.locator("#unplaced-stops .unplaced-stop")).to_have_count(0)


def test_fits_a_phone_screen(app):
    app.set_viewport_size({"width": 390, "height": 844})
    overflow = app.evaluate("document.documentElement.scrollWidth > window.innerWidth")
    assert not overflow


def test_search_explains_when_there_are_no_matches(app):
    app.locator("#search").fill("not a tree")
    expect(app.locator(".tree-row")).to_have_count(0)
    expect(app.locator("#empty-state")).to_be_visible()
    expect(app.locator("#empty-state")).to_contain_text("Try another name")
    expect(app.locator("#unplaced-stops")).to_be_hidden()
