export function toCsv(rows: any[], delimiter: string = ',', includeSepHint: boolean = true): string {
  if (!Array.isArray(rows) || rows.length === 0) return '';
  const headers: string[] = Array.from(
    rows.reduce((set: Set<string>, row: Record<string, any>) => {
      Object.keys(row || {}).forEach((k) => set.add(k));
      return set;
    }, new Set<string>())
  );

  const escape = (value: any) => {
    const s = value === null || value === undefined ? '' : String(value);
    const needsQuotes = /["\n\r,;]/.test(s);
    const escaped = s.replace(/"/g, '""');
    return needsQuotes ? `"${escaped}"` : escaped;
  };

  const sepHint = `sep=${delimiter}`;
  const headerLine = headers.map(escape).join(delimiter);
  const lines = rows.map((row: Record<string, any>) => headers.map((h: string) => escape(row[h])).join(delimiter));
  const parts = includeSepHint ? [sepHint, headerLine, ...lines] : [headerLine, ...lines];
  return parts.join('\r\n');
}

export function downloadTextFile(filename: string, content: string, mime: string = 'text/plain;charset=utf-8', withBom: boolean = false) {
  const BOM = '\uFEFF';
  const blob = new Blob([withBom ? BOM + content : content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadCsv(filename: string, rows: any[], delimiter: string = ',') {
  const csv = toCsv(rows, delimiter, true);
  downloadTextFile(filename, csv, 'text/csv;charset=utf-8', true);
}

function encodeUtf16LeWithBom(content: string): Uint8Array {
  const str = content;
  const bytes = new Uint8Array(2 + str.length * 2);
  bytes[0] = 0xFF; bytes[1] = 0xFE;
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    const offset = 2 + i * 2;
    bytes[offset] = code & 0xFF;
    bytes[offset + 1] = (code >> 8) & 0xFF; 
  }
  return bytes;
}

export function downloadCsvUtf16(filename: string, rows: any[], delimiter: string = '\t', includeSepHint: boolean = false) {
  const csv = toCsv(rows, delimiter, includeSepHint);
  const bytes = encodeUtf16LeWithBom(csv);
  const blob = new Blob([bytes], { type: 'text/csv;charset=utf-16le' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}


