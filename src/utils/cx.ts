/** Join class names, skipping falsy values. */
export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

/** Turn "On Brand" / "Large title" into "on-brand" / "large-title" for CSS modifiers. */
export const mod = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-');
