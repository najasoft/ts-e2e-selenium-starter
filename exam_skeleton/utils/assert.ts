export function assert(cond: unknown, msg: string): void {
    if (!cond) throw new Error('ASSERTION FAILED: ' + msg);
}
export function assertText(actual: string, expected: string, ctx?: string): void {
    if (actual.trim() !== expected) {
        throw new Error(`ASSERT TEXT FAILED${ctx ? ' [' + ctx + ']' : ''}: expected='${expected}' got='${actual}'`);
    }
}
