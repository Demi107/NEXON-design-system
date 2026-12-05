import { test, expect } from '@playwright/test';
import { templates, openStory } from './stories';

/** Every template must fit from the smallest supported iPhone (320) to the largest (430): nothing sticks out sideways. */
for (const width of [320, 393, 430]) {
  for (const s of templates) {
    test(`width ${width}: ${s.name}`, async ({ page }) => {
      await page.setViewportSize({ width: width + 200, height: 1000 });
      await openStory(page, s.id, `device:${width}`);
      const out = await page.evaluate(() => {
        const frame = document.querySelector('[data-device-frame]') as HTMLElement;
        const box = frame.getBoundingClientRect();
        const fr = { left: box.left + frame.clientLeft, right: box.left + frame.clientLeft + frame.clientWidth, width: frame.clientWidth };
        const bad: string[] = [];
        for (const el of Array.from(frame.querySelectorAll<HTMLElement>('*'))) {
          const b = el.getBoundingClientRect();
          if (!b.width || !b.height || getComputedStyle(el).visibility === 'hidden') continue;
          // What the user can actually see: clip by every scrolling / clipping ancestor inside the frame.
          const r = { left: b.left, right: b.right };
          for (let a = el.parentElement; a && a !== frame; a = a.parentElement) {
            if (getComputedStyle(a).overflowX !== 'visible') { const ar = a.getBoundingClientRect(); r.left = Math.max(r.left, ar.left); r.right = Math.min(r.right, ar.right); }
          }
          if (r.right <= r.left) continue;
          if (r.right > fr.right + 1 || r.left < fr.left - 1) bad.push(`${el.tagName.toLowerCase()}.${String(el.getAttribute('class') ?? '').split(' ')[0]} ${Math.round(r.left - fr.left)}..${Math.round(r.right - fr.left)}`);
        }
        return { width: Math.round(fr.width), bad: bad.slice(0, 5) };
      });
      expect(out.width).toBe(width);
      expect(out.bad).toEqual([]);
    });
  }
}
