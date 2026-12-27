import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';

function getFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    return entry.isDirectory() ? getFiles(file) : [file];
  });
}

describe('Stub-proofing', () => {
  it('scans all src files for stubs and alerts', () => {
    // Find all files in src, excluding __tests__ and test files
    const files = getFiles('src').filter((file) => {
      const pathParts = file.split(sep);
      const fileName = pathParts.at(-1) ?? '';
      return !pathParts.includes('__tests__') &&
        !/\.test\./.test(fileName) &&
        !/\.spec\./.test(fileName);
    });

    const violations: string[] = [];
    const hasStub = (line: string) => {
      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
      if (/\b(alert|confirm|prompt)\(/i.test(line) && !line.includes('window.confirm') && !line.includes('function Alert')) return true;
      return false;
    };

    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      const lines = content.split('\n');
      for (let i = 0; i < lines.length; i++) {
        if (hasStub(lines[i])) {
          violations.push(`${file}:${i + 1}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });
});
