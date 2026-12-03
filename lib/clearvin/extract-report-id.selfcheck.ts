import {
  extractHtmlFromReportJson,
  extractReportIdFromClearVinPayload,
} from "./extract-report-id";

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

const json = {
  status: "ok",
  result: { id: "rep_9f3a21", html: "<html>ok</html>" },
};
assert(
  extractReportIdFromClearVinPayload("", json) === "rep_9f3a21",
  "json result.id",
);
assert(
  extractHtmlFromReportJson(json) === "<html>ok</html>",
  "embedded html",
);

const clearVinEnvelope = {
  status: "ok",
  result: {
    id: "935BFC13",
    vin: "2C4RDGCG7CR359109",
    html_report: "<!DOCTYPE html><html>report</html>",
  },
};
assert(
  extractReportIdFromClearVinPayload("", clearVinEnvelope) === "935BFC13",
  "clearvin result.id",
);
assert(
  extractHtmlFromReportJson(clearVinEnvelope) ===
    "<!DOCTYPE html><html>report</html>",
  "clearvin html_report",
);
assert(
  extractReportIdFromClearVinPayload(
    '<meta name="reportId" content="ABC12345">',
    null,
  ) === "ABC12345",
  "html meta reportId",
);
assert(
  extractReportIdFromClearVinPayload('data-report-id="uuid-like_01"', null) ===
    "uuid-like_01",
  "data-report-id",
);

console.log("extract-report-id.selfcheck: ok");
