export function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function localId(prefix: string): string {
  const random = crypto.getRandomValues(new Uint32Array(2));
  return `${prefix}-${random[0]!.toString(36)}${random[1]!.toString(36)}`;
}

export function normalizeText(value: string, max = 500): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function hasDangerousContent(value: string): boolean {
  return /<\s*script|javascript:|data:text\/html|on\w+\s*=/i.test(value);
}
