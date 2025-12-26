type Path = string | Array<string | number>;

type Primitive = string | number | boolean | null | undefined;

type Indexable = {
  [key: string]: Indexable | Primitive;
};

/* Overloads */
export function get<T>(
  object: Indexable | null | undefined,
  path: Path
): T | undefined;

export function get<T, D>(
  object: Indexable | null | undefined,
  path: Path,
  defaultValue: D
): T | D;

/* Implementation */
export function get<T, D>(
  object: Indexable | null | undefined,
  path: Path,
  defaultValue?: D
): T | D | undefined {
  if (object == null) return defaultValue;

  const keys: Array<string | number> = Array.isArray(path)
    ? path
    : path
        .replace(/\[(\d+)\]/g, '.$1')
        .split('.')
        .filter(Boolean);

  const result = keys.reduce<Indexable | Primitive | undefined>(
    (acc, key) => {
      if (acc == null || typeof acc !== 'object') return undefined;
      return acc[String(key)];
    },
    object
  );

  return result === undefined ? defaultValue : (result as T);
}
