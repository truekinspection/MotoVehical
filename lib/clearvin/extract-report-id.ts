/**
 * Try to recover ClearVin report id from JSON or embedded HTML metadata.
 */

function asId(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return undefined;
}

function idFromRecord(rec: Record<string, unknown>): string | undefined {
  return (
    asId(rec.reportId) ??
    asId(rec.report_id) ??
    asId(rec.clearvinReportId) ??
    asId(rec.clearvin_report_id) ??
    asId(rec.id)
  );
}

export function extractHtmlFromReportJson(parsed: unknown): string | undefined {
  if (!parsed || typeof parsed !== "object") return undefined;
  const root = parsed as Record<string, unknown>;
  const candidates = [root.html, root.html_report, root.reportHtml, root.body];
  for (const c of candidates) {
    if (typeof c === "string" && c.includes("<")) return c;
  }
  const result = root.result;
  if (result && typeof result === "object") {
    const rec = result as Record<string, unknown>;
    // ClearVIN vendor API uses `html_report` for format=html JSON envelopes.
    const inner = [rec.html_report, rec.html, rec.reportHtml, rec.body];
    for (const c of inner) {
      if (typeof c === "string" && c.includes("<")) return c;
    }
  }
  return undefined;
}

function extractReportIdFromText(bodyText: string): string | undefined {
  const head = bodyText.slice(0, 200_000);

  const patterns: RegExp[] = [
    /"(?:reportId|report_id|clearvinReportId)"\s*:\s*"([^"\\]{4,64})"/i,
    /'(?:reportId|report_id|clearvinReportId)'\s*:\s*'([^'\\]{4,64})'/i,
    /\b(?:reportId|report_id)\s*=\s*["']([^"']{4,64})["']/i,
    /\bdata-report-id\s*=\s*["']([^"']{4,64})["']/i,
    /\bname\s*=\s*["']reportId["'][^>]*\bcontent\s*=\s*["']([^"']{4,64})["']/i,
    /\bcontent\s*=\s*["']([^"']{4,64})["'][^>]*\bname\s*=\s*["']reportId["']/i,
    /Report\s*ID\s*[:#]\s*([A-Za-z0-9_-]{4,64})/i,
    /(?:report|data)[-_]?id\s*[=:]\s*["']?([A-Za-z0-9_-]{6,64})["']?/i,
  ];

  for (const pattern of patterns) {
    const match = head.match(pattern);
    if (match?.[1]?.trim()) return match[1].trim();
  }

  return undefined;
}

export function extractReportIdFromClearVinPayload(
  bodyText: string,
  parsedJson: unknown | null,
): string | undefined {
  if (parsedJson && typeof parsedJson === "object") {
    const root = parsedJson as Record<string, unknown>;
    if (root.status === "error") return undefined;

    const result = root.result;
    if (result && typeof result === "object") {
      const fromResult = idFromRecord(result as Record<string, unknown>);
      if (fromResult) return fromResult;

      const nested = (result as Record<string, unknown>).report;
      if (nested && typeof nested === "object") {
        const fromNested = idFromRecord(nested as Record<string, unknown>);
        if (fromNested) return fromNested;
      }
    }

    const fromRoot =
      asId(root.reportId) ??
      asId(root.report_id) ??
      asId(root.clearvinReportId) ??
      asId(root.clearvin_report_id);
    if (fromRoot) return fromRoot;
  }

  return extractReportIdFromText(bodyText);
}
