import { test, expect, type Page } from "@playwright/test";

// The /book day-tour stepper (tour → date & group → kosher → details).
// booking.create is mocked in every test, so no run ever writes a booking.

async function preparePage(page: Page, acceptCookies = true) {
  await page.clock.setFixedTime(new Date("2026-12-08T14:00:00Z"));
  await page.addInitScript(acceptCookies => {
    if (acceptCookies) localStorage.setItem("cookie-consent-accepted", "true");
    localStorage.setItem(
      "wiro_newsletter_dismissed",
      String(Date.now() + 86400000)
    );
    localStorage.setItem("wiro-preferred-language", "en");
    // Capture the WhatsApp hand-off instead of opening a tab.
    window.open = ((url?: string | URL) => {
      (window as unknown as { __opened?: string }).__opened = String(url);
      return null;
    }) as typeof window.open;
  }, acceptCookies);
}

// Later page.route() handlers take precedence, so individual tests can
// register their own booking.create handler on top of this default.
async function mockBookingCreate(page: Page) {
  const bodies: unknown[] = [];
  await page.route(/\/api\/trpc\/booking\.create/, async route => {
    bodies.push(route.request().postDataJSON());
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          result: {
            data: {
              json: {
                success: true,
                message: "Booking created successfully",
                bookingId: 4242,
              },
            },
          },
        },
      ]),
    });
  });
  return bodies;
}

async function goToDetails(page: Page) {
  await page.goto("/book?tour=maerim-sticky-waterfalls");
  await page.locator("#requested-tour-date").fill("2027-08-20");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator("#contactName")).toBeVisible();
}

test.describe("Booking stepper", () => {
  test.beforeEach(async ({ page }) => {
    await preparePage(page);
    await mockBookingCreate(page);
  });

  test("loads on the tour step with all six tours", async ({ page }) => {
    await page.goto("/book");

    await expect(
      page.getByRole("heading", { level: 1, name: "Book your day" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Choose your tour" })
    ).toBeVisible();
    await expect(page.locator(".wx-opt")).toHaveCount(6);
    await expect(
      page.getByRole("link", { name: "Use the full trip planner" })
    ).toHaveAttribute("href", "/plan-trip");
  });

  test("starts on the date step when a tour is passed in the URL", async ({
    page,
  }) => {
    await page.goto("/book?tour=maerim-sticky-waterfalls");

    await expect(
      page.getByRole("heading", { name: "When, and who's coming?" })
    ).toBeVisible();
    await expect(
      page.getByRole("complementary", { name: "Your day" })
    ).toContainText("Sticky Waterfalls");
  });

  test("requires a date before continuing", async ({ page }) => {
    await page.goto("/book?tour=maerim-sticky-waterfalls");

    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByRole("alert")).toHaveText("Pick a date to continue");

    await page.locator("#requested-tour-date").fill("2027-08-20");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(
      page.getByRole("heading", { name: "Your kosher level" })
    ).toBeVisible();
  });

  test("group counters stay within bounds", async ({ page }) => {
    await page.goto("/book?tour=maerim-sticky-waterfalls");

    const fewerAdults = page.getByRole("button", { name: "Fewer Adults" });
    await fewerAdults.click();
    await fewerAdults.click();
    await expect(
      page.getByRole("complementary", { name: "Your day" })
    ).toContainText("1 adult");

    const moreKids = page.getByRole("button", { name: "More Kids" });
    for (let i = 0; i < 6; i++) await moreKids.click();
    await expect(page.getByText(/7 travelers/)).toBeVisible();
  });

  test("validates name, phone and consent without submitting", async ({
    page,
  }) => {
    let created = 0;
    await page.route(/\/api\/trpc\/booking\.create/, route => {
      created += 1;
      return route.abort();
    });
    await goToDetails(page);

    await page.locator("#contactPhone").fill("abc");
    await page
      .getByRole("button", { name: /save request and open whatsapp/i })
      .click();

    await expect(page.getByText("Tell us your name")).toBeVisible();
    await expect(
      page.getByText("WhatsApp number, with country code")
    ).toBeVisible();
    await expect(
      page.getByText("Please agree to the Terms of Service and Privacy Policy")
    ).toBeVisible();
    expect(created).toBe(0);
  });

  test("keeps touch-sized inputs on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await goToDetails(page);

    const box = await page.locator("#contactName").boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  });

  test("saves the request, then hands off to tracked WhatsApp", async ({
    page,
  }) => {
    const bodies = await mockBookingCreate(page);
    await goToDetails(page);

    await page.locator("#contactName").fill("Stepper Test");
    await page.locator("#contactPhone").fill("+972 50 123 4567");
    await page.getByRole("checkbox", { name: /I agree/ }).check();
    await page
      .getByRole("button", { name: /save request and open whatsapp/i })
      .click();

    await expect(
      page.getByRole("heading", {
        name: "Request saved — continue in WhatsApp",
      })
    ).toBeVisible();
    await expect(page.getByText("WIRO-4242")).toBeVisible();

    const opened = await page.evaluate(
      () => (window as unknown as { __opened?: string }).__opened ?? ""
    );
    expect(opened).toMatch(/wa\.me/);
    expect(opened).toMatch(/BOOKING-SUBMIT-EN/);
    expect(decodeURIComponent(opened)).toContain("Sticky Waterfalls");

    const sent = JSON.stringify(bodies[0]);
    expect(sent).toContain('"contactName":"Stepper Test"');
    expect(sent).toContain('"includesTrip":true');
    expect(sent).toContain("maerim-sticky-waterfalls");
  });

  test("hands package links to the full planner", async ({ page }) => {
    await page.goto("/book?package=northern-thailand-3d2n");

    await expect(page).toHaveURL(/\/plan-trip\?package=northern-thailand-3d2n/);
  });
});

test.describe("Explicit route and future-date choices", () => {
  test.beforeEach(async ({ page }) => {
    await preparePage(page);
    await mockBookingCreate(page);
  });

  test("requires an intentional route and rejects invalid direct intent", async ({
    page,
  }) => {
    await page.goto("/book?tour=not-a-route");
    await expect(page.locator(".wx-opt[aria-pressed=true]")).toHaveCount(0);
    await expect(page.getByText("No tour selected")).toBeVisible();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.getByRole("alert")).toHaveText(
      "Choose a tour to continue"
    );
    await page.getByRole("button", { name: /^Mae Kampong/ }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.locator("#requested-tour-date")).toBeVisible();
  });

  test("later date keeps its year, survives back and language change, and flags Shabbat", async ({
    page,
  }) => {
    await page.goto("/book?tour=maerim-sticky-waterfalls");
    await page.locator("#requested-tour-date").fill("2027-08-20");
    await expect(page.locator("#shabbat-date-note")).toContainText(
      "Friday / Saturday selected"
    );
    await expect(
      page.getByRole("complementary", { name: "Your day" })
    ).toContainText("2027");
    await page
      .getByRole("button", { name: "Change tour", exact: true })
      .first()
      .click();
    await expect(page.locator(".wx-opt[aria-pressed=true]")).toContainText(
      "Sticky Waterfalls"
    );
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.locator("#requested-tour-date")).toHaveValue(
      "2027-08-20"
    );
    await page
      .getByRole("button", { name: "עברית: switch language to Hebrew" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByLabel("תאריך הטיול המבוקש")).toHaveValue(
      "2027-08-20"
    );
  });

  test("rejects past dates while preserving the selected route", async ({
    page,
  }) => {
    await page.goto("/book?tour=maerim-sticky-waterfalls");
    await page.locator("#requested-tour-date").fill("2020-01-01");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.getByRole("alert")).toHaveText(
      "Choose an eligible future date"
    );
    await expect(page.locator("#requested-tour-date")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    await expect(page.locator("#requested-tour-date")).toBeFocused();
  });

  test("failed save keeps details and offers an explicit unsaved WhatsApp path", async ({
    page,
  }) => {
    let attempts = 0;
    await page.route(/\/api\/trpc\/booking\.create/, route => {
      attempts++;
      return route.fulfill({
        status: 500,
        contentType: "application/json",
        body: "{}",
      });
    });
    await goToDetails(page);
    await page.locator("#contactName").fill("Failure Path Test");
    await page.locator("#contactPhone").fill("+972 50 123 4567");
    await page.getByRole("checkbox", { name: /I agree/ }).check();
    await page
      .getByRole("button", { name: /save request and open whatsapp/i })
      .click();
    await expect(
      page.getByRole("button", { name: "Open WhatsApp without saving" })
    ).toBeVisible();
    await expect(page.locator("#contactName")).toHaveValue("Failure Path Test");
    expect(attempts).toBe(1);
  });
});

test.describe("Mobile contact crowding", () => {
  test("reserves cookie space, hides duplicate actions and fits narrow Hebrew screens", async ({
    page,
  }) => {
    await preparePage(page, false);
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto("/");
    await page.evaluate(() =>
      localStorage.removeItem("cookie-consent-accepted")
    );
    await page.reload();
    const notice = page.getByRole("region", { name: "Cookie consent" });
    await expect(notice).toBeVisible();
    await expect(
      page.getByRole("group", { name: "Quick actions" })
    ).toHaveCount(0);
    await expect
      .poll(() =>
        page.evaluate(() =>
          parseFloat(getComputedStyle(document.body).paddingBottom)
        )
      )
      .toBeGreaterThan(60);
    await expect(
      page.getByRole("button", { name: "Accept", exact: true })
    ).toBeVisible();
    const accept = await page
      .getByRole("button", { name: "Accept", exact: true })
      .boundingBox();
    expect(accept!.height).toBeGreaterThanOrEqual(44);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
    await page.getByRole("button", { name: "Accept", exact: true }).click();
    await expect(notice).toHaveCount(0);
    await expect
      .poll(() =>
        page.evaluate(() =>
          parseFloat(getComputedStyle(document.body).paddingBottom)
        )
      )
      .toBe(0);
    // The hero already has a primary WhatsApp action, so the floating one stays hidden.
    await page.evaluate(() => scrollTo(0, 0));
    await expect(
      page.getByRole("group", { name: "Quick actions" })
    ).toHaveCount(0);
    await page.locator("#wx-map-title").scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("group", { name: "Quick actions" })
    ).toHaveCount(1);
    await page.goto("/book");
    await page
      .getByRole("button", { name: "עברית: switch language to Hebrew" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(
      page.getByRole("group", { name: "פעולות מהירות" })
    ).toHaveCount(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
  });
});
