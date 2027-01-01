export type SheetCells = Record<string, string>;

export const COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
export const ROW_COUNT = 16;

const CELL_REF_RE = /^[A-J](?:[1-9]|1[0-6])$/;

export function expandCellRange(spec: string): string[] {
  const trimmed = spec.trim().toUpperCase();
  if (trimmed.includes(':')) {
    const [startRaw, endRaw] = trimmed.split(':');
    const sc = startRaw.replace(/[0-9]/g, '');
    const sr = Number(startRaw.replace(/[A-Z]/g, ''));
    const ec = endRaw.replace(/[0-9]/g, '');
    const er = Number(endRaw.replace(/[A-Z]/g, ''));
    const sci = COLS.indexOf(sc);
    const eci = COLS.indexOf(ec);
    if (sci >= 0 && eci >= 0 && sr >= 1 && er >= 1) {
      const refs: string[] = [];
      for (let c = Math.min(sci, eci); c <= Math.max(sci, eci); c++) {
        for (let r = Math.min(sr, er); r <= Math.max(sr, er); r++) {
          if (r <= ROW_COUNT) refs.push(`${COLS[c]}${r}`);
        }
      }
      return refs;
    }
  }
  return trimmed
    .split(',')
    .map((s) => s.trim())
    .filter((s) => CELL_REF_RE.test(s));
}

function evalSimpleArithmetic(expr: string): number | null {
  // Strictly tokenize numbers and + - * / ( ) with zero eval/Function
  const tokens = expr.match(/\d+(?:\.\d+)?|[+\-*/()]/g);
  if (!tokens || tokens.join('') !== expr.replace(/\s+/g, '')) return null;
  let pos = 0;

  const parseExpr = (): number => {
    let val = parseTerm();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const op = tokens[pos++];
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parseFactor();
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      const op = tokens[pos++];
      const rhs = parseFactor();
      val = op === '*' ? val * rhs : rhs === 0 ? NaN : val / rhs;
    }
    return val;
  };

  const parseFactor = (): number => {
    const tok = tokens[pos];
    if (tok === '(') {
      pos++;
      const inner = parseExpr();
      if (tokens[pos] !== ')') return NaN;
      pos++;
      return inner;
    }
    if (tok === '-') {
      pos++;
      return -parseFactor();
    }
    if (tok !== undefined) {
      pos++;
      return Number(tok);
    }
    return NaN;
  };

  const result = parseExpr();
  if (pos !== tokens.length || !Number.isFinite(result)) return null;
  return result;
}

export function evaluateCell(
  ref: string,
  cells: SheetCells,
  visited: Set<string> = new Set()
): string {
  const key = ref.toUpperCase();
  if (visited.has(key)) return '#CYCLE!';
  const raw = cells[key] ?? '';
  if (!raw.startsWith('=')) return raw;

  const nextVisited = new Set(visited);
  nextVisited.add(key);

  const body = raw.slice(1).trim();
  const upper = body.toUpperCase();

  const fnMatch = upper.match(/^(SUM|AVG|AVERAGE|MIN|MAX|COUNT)\(([^)]*)\)$/);
  if (fnMatch) {
    const fn = fnMatch[1];
    const arg = fnMatch[2];
    const refs = expandCellRange(arg);
    const nums = refs
      .map((r) => Number(evaluateCell(r, cells, nextVisited)))
      .filter((n) => Number.isFinite(n));
    if (fn === 'COUNT') return String(nums.length);
    if (nums.length === 0) return '0';
    let out = 0;
    if (fn === 'SUM') out = nums.reduce((a, b) => a + b, 0);
    else if (fn === 'AVG' || fn === 'AVERAGE') out = nums.reduce((a, b) => a + b, 0) / nums.length;
    else if (fn === 'MIN') out = Math.min(...nums);
    else if (fn === 'MAX') out = Math.max(...nums);
    return String(Number(out.toFixed(4)));
  }

  // Replace cell references with their evaluated numeric values
  const substituted = upper.replace(/\b[A-J](?:1[0-6]|[1-9])\b/g, (match) => {
    const val = evaluateCell(match, cells, nextVisited);
    const num = Number(val);
    return Number.isFinite(num) ? String(num) : '0';
  });

  const result = evalSimpleArithmetic(substituted);
  if (result === null) return '#ERR';
  return String(Number(result.toFixed(4)));
}
