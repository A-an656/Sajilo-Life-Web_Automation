/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");

const XLSX = require("xlsx");
const pptxgen = require("pptxgenjs");

function readCsv(csvPath) {
  const raw = fs.readFileSync(csvPath, "utf8");
  const lines = raw.split(/\r?\n/).filter(Boolean);
  const headers = lines[0].split(",").map((h) => h.trim());
  const rows = lines.slice(1).map((line) => {
    // naive CSV split (ok for our simple matrix)
    const cols = line.split(",").map((c) => c.trim());
    const obj = {};
    for (let i = 0; i < headers.length; i++) obj[headers[i]] = cols[i] ?? "";
    return obj;
  });
  return { headers, rows };
}

function generateXlsxFromCsv(csvPath, outXlsxPath) {
  const { headers, rows } = readCsv(csvPath);
  const ws = XLSX.utils.json_to_sheet(rows, { header: headers });

  // basic column widths
  ws["!cols"] = headers.map((h) => ({ wch: Math.min(Math.max(h.length + 2, 18), 48) }));

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Automation Matrix");
  XLSX.writeFile(wb, outXlsxPath);
}

function addTitleSlide(pptx) {
  const slide = pptx.addSlide();
  slide.background = { color: "0F172A" };
  slide.addText("Sajilo Admin — Automation Framework", {
    x: 0.7,
    y: 1.4,
    w: 12.0,
    h: 0.8,
    fontFace: "Segoe UI",
    fontSize: 34,
    color: "38BDF8",
    bold: true,
  });
  slide.addText("Playwright · TypeScript · POM · Highlighted Actions", {
    x: 0.7,
    y: 2.3,
    w: 12.0,
    h: 0.6,
    fontFace: "Segoe UI",
    fontSize: 18,
    color: "E2E8F0",
  });
}

function addStructureSlide(pptx) {
  const slide = pptx.addSlide();
  slide.background = { color: "0F172A" };
  slide.addText("Enterprise module-based structure", {
    x: 0.7,
    y: 0.4,
    w: 12.0,
    h: 0.6,
    fontFace: "Segoe UI",
    fontSize: 26,
    color: "38BDF8",
    bold: true,
  });

  const tree = [
    "pages/",
    "  auth/ (login, logout)",
    "  dashboard/",
    "  admin-user-management/",
    "  offer-management/",
    "  store-management/",
    "  shared/ (base, sidebar, navbar)",
    "",
    "tests/ (mirrors modules)",
    "fixtures/ (test-fixtures.ts)",
    "utils/ (highlight, action-helper, ...)",
    "constants/ (urls, credentials, ...)",
  ].join("\n");

  slide.addText(tree, {
    x: 0.9,
    y: 1.2,
    w: 12.0,
    h: 5.4,
    fontFace: "Consolas",
    fontSize: 16,
    color: "E2E8F0",
  });
}

function addHighlightSlide(pptx) {
  const slide = pptx.addSlide();
  slide.background = { color: "0F172A" };
  slide.addText("Selenium-style element highlighter", {
    x: 0.7,
    y: 0.4,
    w: 12.0,
    h: 0.6,
    fontFace: "Segoe UI",
    fontSize: 26,
    color: "38BDF8",
    bold: true,
  });

  const bullets = [
    "All actions flash the target element (red border + yellow background)",
    "Wrapped actions: click, fill, hover, check, uncheck, selectOption",
    "Improves demos + debugging visibility",
    "Implemented in utils/highlight.ts + utils/action-helper.ts",
  ];

  slide.addText(
    bullets.map((b) => `• ${b}`).join("\n"),
    {
      x: 0.9,
      y: 1.3,
      w: 12.0,
      h: 4.8,
      fontFace: "Segoe UI",
      fontSize: 18,
      color: "E2E8F0",
    },
  );
}

function addTraceabilitySlide(pptx, xlsxPath) {
  const slide = pptx.addSlide();
  slide.background = { color: "0F172A" };
  slide.addText("Traceability matrix (Excel)", {
    x: 0.7,
    y: 0.4,
    w: 12.0,
    h: 0.6,
    fontFace: "Segoe UI",
    fontSize: 26,
    color: "38BDF8",
    bold: true,
  });
  slide.addText(
    [
      "An Excel-ready automation matrix is generated from the CSV.",
      "",
      `File: ${path.basename(xlsxPath)}`,
      "",
      "Columns: TC_ID, Module, Manual_TC_Examples, Automation_Spec, Automation_Scenario, Preconditions, Priority, Notes",
    ].join("\n"),
    {
      x: 0.9,
      y: 1.3,
      w: 12.0,
      h: 4.8,
      fontFace: "Segoe UI",
      fontSize: 18,
      color: "E2E8F0",
    },
  );
}

function generatePptx(outPptxPath, outXlsxPath) {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";

  addTitleSlide(pptx);
  addStructureSlide(pptx);
  addHighlightSlide(pptx);
  addTraceabilitySlide(pptx, outXlsxPath);

  pptx.writeFile({ fileName: outPptxPath });
}

function main() {
  const root = path.resolve(__dirname, "..");
  const csvPath = path.join(root, "docs", "automation-test-matrix.csv");
  const outXlsxPath = path.join(root, "docs", "automation-test-matrix.xlsx");
  const outPptxPath = path.join(root, "docs", "demo-framework-overview.pptx");

  if (!fs.existsSync(csvPath)) {
    console.error(`Missing ${csvPath}`);
    process.exit(1);
  }

  generateXlsxFromCsv(csvPath, outXlsxPath);
  generatePptx(outPptxPath, outXlsxPath);

  console.log(`Generated: ${outXlsxPath}`);
  console.log(`Generated: ${outPptxPath}`);
}

main();

