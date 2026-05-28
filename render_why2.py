import os, time
from playwright.sync_api import sync_playwright

OUT = "/mnt/user-data/outputs"
for f in os.listdir(OUT):
    if f.startswith("why2-"):
        os.remove(os.path.join(OUT, f))

def scroll_to_why(page, offset=-60):
    page.evaluate(f"""
      (() => {{
        const el = document.getElementById('why');
        const y = el.getBoundingClientRect().top + window.scrollY + ({offset});
        window.scrollTo({{ top: y, behavior: 'instant' }});
      }})();
    """)

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path="/opt/pw-browsers/chromium-1194/chrome-linux/chrome",
        args=["--no-sandbox"],
    )

    # Desktop default
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
    page = ctx.new_page()
    page.goto("http://localhost:3024/", wait_until="networkidle", timeout=20000)
    time.sleep(1.4)
    scroll_to_why(page, offset=-30)
    time.sleep(0.7)
    page.screenshot(path=f"{OUT}/why2-01-default.png", clip={"x":0,"y":0,"width":1440,"height":900})

    # Hover ROI-First (card index 1)
    card = page.locator(".why-card").nth(1)
    box = card.bounding_box()
    page.mouse.move(box["x"]+box["width"]/2, box["y"]+box["height"]/2)
    time.sleep(0.7)
    page.screenshot(path=f"{OUT}/why2-02-hover-roi.png", clip={"x":0,"y":0,"width":1440,"height":900})

    # Hover Long-Term Partnership (card index 3) — last card
    page.mouse.move(5,5)
    time.sleep(0.5)
    card = page.locator(".why-card").nth(3)
    box = card.bounding_box()
    page.mouse.move(box["x"]+box["width"]/2, box["y"]+box["height"]/2)
    time.sleep(0.7)
    page.screenshot(path=f"{OUT}/why2-03-hover-partnership.png", clip={"x":0,"y":0,"width":1440,"height":900})

    # Mobile
    ctx2 = browser.new_context(viewport={"width":390,"height":844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    page2 = ctx2.new_page()
    page2.goto("http://localhost:3024/", wait_until="networkidle", timeout=20000)
    time.sleep(1.4)
    scroll_to_why(page2, offset=-30)
    time.sleep(0.6)
    page2.screenshot(path=f"{OUT}/why2-04-mobile.png", full_page=False)

    browser.close()

for f in sorted(os.listdir(OUT)):
    if f.startswith("why2-"):
        print(f"  {f}  ({os.path.getsize(os.path.join(OUT, f)):,} bytes)")
