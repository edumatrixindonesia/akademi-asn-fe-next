import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import Footer from "../components/layouts/footer";
import { footerDefault } from "../data/footer";

test("Call Center link always opens published number", () => {
  const html = renderToStaticMarkup(<Footer {...footerDefault()} />);

  expect(html).toContain('aria-label="Chat via WhatsApp 0857-1221-7876"');
  expect(html).toContain('href="https://wa.me/6285712217876"');
  // No rotating Admin Konsultasi number is baked into the footer.
  expect(html).not.toContain("api.whatsapp.com/send?phone=");
});
