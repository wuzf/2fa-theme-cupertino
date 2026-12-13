import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Window } from "happy-dom";
import { mount } from "../src/theme.js";
import { hostAppearance } from "../src/hostAppearance.js";
import { createSyntheticSdk } from "../dev/synthetic-sdk.js";

function fixture(t, settings = {}) {
  const window = new Window({ url: "https://cupertino.test/" });
  const root = window.document.createElement("div");
  window.document.body.append(root);
  const mock = createSyntheticSdk();
  mock.emit();
  const app = mount({
    root,
    sdk: mock.sdk,
    appearance: { settings },
  });
  t.after(async () => {
    app.unmount();
    await window.happyDOM.abort();
  });
  const $ = (selector) => root.querySelector(selector);
  return { window, root, mock, app, $ };
}

test("applies accent and density settings on mount and live update()", (t) => {
  const { $, app, mock } = fixture(t);
  const surface = $(".cup-theme");
  assert.equal(surface.dataset.accent, "blue");
  assert.equal(surface.dataset.density, "comfortable");
  assert.deepEqual(mock.appearances.at(-1), hostAppearance({}, false));

  app.update({ settings: { accent: "indigo", density: "compact" } });
  assert.equal(surface.dataset.accent, "indigo");
  assert.equal(surface.dataset.density, "compact");
  assert.deepEqual(
    mock.appearances.at(-1),
    hostAppearance({ accent: "indigo" }, false),
  );

  app.update({ settings: { accent: "teal", density: "comfortable" } });
  assert.equal(surface.dataset.accent, "teal");
  assert.equal(surface.dataset.density, "comfortable");
  assert.deepEqual(
    mock.appearances.at(-1),
    hostAppearance({ accent: "teal" }, false),
  );

  // Unknown accent safely falls back to blue.
  app.update({ settings: { accent: "unknown" } });
  assert.equal(surface.dataset.accent, "blue");
});

test("macOS sidebar filters services, shows count pills and opens quick flows", (t) => {
  const { $, root, mock } = fixture(t);
  const items = [...root.querySelectorAll(".cup-sidebar-item")];
  assert.equal(items.length, 7); // All accounts + 6 sample services
  assert.equal(items[0].getAttribute("aria-current"), "true");
  assert.equal(items[0].querySelector(".cup-count-pill").textContent, "6");

  const githubBtn = root.querySelector(
    '.cup-sidebar-item[data-value="GitHub"]',
  );
  assert.ok(githubBtn);
  githubBtn.click();
  assert.equal(mock.sdk.getSnapshot().library.view.serviceFilter, "GitHub");
  assert.equal(githubBtn.getAttribute("aria-current"), "true");
  assert.equal(items[0].getAttribute("aria-current"), null);
  assert.deepEqual(
    [...root.querySelectorAll(".cup-groups .cup-card")].map(
      (c) => c.dataset.account,
    ),
    ["github"],
  );

  // Clicking All accounts clears the service filter.
  items[0].click();
  assert.equal(mock.sdk.getSnapshot().library.view.serviceFilter, null);
  assert.equal(items[0].getAttribute("aria-current"), "true");

  // Scan remains available in the header.
  const scanBtn = $(".cup-scan-button");
  scanBtn.click();
  const lastScan = mock.calls
    .filter((c) => c.method === "host.open")
    .at(-1)?.value;
  assert.deepEqual(lastScan.request, { kind: "scan-import" });
  assert.ok(lastScan.options.returnFocus === scanBtn);
});

test("TOTP cards render circular conic-gradient ring while HOTP cards hide it", async (t) => {
  const { $ } = fixture(t);
  const totpRing = $('[data-account="google"] .cup-ring');
  const hotpRing = $('[data-account="hotp"] .cup-ring');
  assert.equal(totpRing.hidden, false);
  assert.equal(hotpRing.hidden, true);
  assert.match(
    totpRing.style.getPropertyValue("--cup-progress"),
    /^\d+(\.\d+)?deg$/,
  );

  // Verify zero url(...) references in all stylesheets.
  for (const file of ["tokens.css", "theme.css"]) {
    const css = await readFile(
      new URL("../src/styles/" + file, import.meta.url),
      "utf8",
    );
    assert.doesNotMatch(css, /url\s*\(/i, file);
  }
});
