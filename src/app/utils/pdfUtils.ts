import autoTable from "jspdf-autotable";
import { Quotation, QuotationItem } from "@/types/quotation";
// Load images as base64 (could also be imported or fetched)
import stampImg from './_images/AHEStamp.png'
import signImg from "./_images/furqan.png";

// --- Add stamp and signature ---


declare module "jspdf" {
  interface jsPDF {
    getNumberOfPages(): number;
    getCurrentPageInfo(): { pageNumber: number };
    lastAutoTable?: { finalY: number };
  }
}

const COMPANY = {
  name: "A. H. Engineering Services",
  tagline: "An Industrial Automation & Control Company",
  address:
    "Office# 2, 2nd Floor, Liaqat Plaza, Liaqat Chowk Sabzazar, Lahore, Pakistan",
  phone: "+92 321 8468477",
  email: "sales@ahengineeringservices.com",
  ntn: "8178168-3",
  gst: "32-77-8762-151-70",
  website: "www.ahengineeringservices.com",
};

// Brand palette
const BLUE: [number, number, number] = [0, 86, 210];
const BLUE_SOFT: [number, number, number] = [240, 246, 255];
const GRAY_900: [number, number, number] = [33, 37, 41];
const GRAY_700: [number, number, number] = [73, 80, 87];
const GRAY_100: [number, number, number] = [245, 245, 245];

async function loadImageAsDataURL(src: string): Promise<string> {
  const res = await fetch(src);
  const blob = await res.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function downloadQuotationPDF(
  quotation: Quotation,
  logoPath = "/assets/images/aheLogo.png"
) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const PAGE_W = doc.internal.pageSize.getWidth();
  const PAGE_H = doc.internal.pageSize.getHeight();
  const MARGIN_X = 15;
  const HEADER_H = 42;
  const FOOTER_H = 16;

  // Load logo
  let logoDataUrl: string | undefined;
  try {
    logoDataUrl = await loadImageAsDataURL(logoPath);
  } catch {
    // ignore
  }



  const currency = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;
  const line = (x1: number, y1: number, x2: number, y2: number) =>
    doc.line(x1, y1, x2, y2);

  // ---------------- Header ----------------
  const drawHeader = () => {
    doc.setFillColor(...BLUE_SOFT);
    doc.rect(0, 0, PAGE_W, HEADER_H, "F");

    if (logoDataUrl) {
      // Logo larger (wider and taller)
      doc.addImage(logoDataUrl, "PNG", MARGIN_X, 8, 40, 20);
    }

    doc.setTextColor(...GRAY_900);
    doc.setFont("times", "bold").setFontSize(24);
    doc.text(COMPANY.name, PAGE_W / 2, 16, { align: "center" });

    doc
      .setFont("times", "italic")
      .setFontSize(10)
      .setTextColor(...GRAY_700);
    doc.text(COMPANY.tagline, PAGE_W / 2, 22, { align: "center" });

    const rightX = PAGE_W - MARGIN_X;
    let y = 25;
    doc
      .setFont("times", "normal")
      .setFontSize(9)
      .setTextColor(...GRAY_700);
    doc.text(`Phone: ${COMPANY.phone}`, rightX, y, { align: "right" });
    y += 5;
    doc.text(`Email: ${COMPANY.email}`, rightX, y, { align: "right" });
    y += 5;
    doc.text(`NTN: ${COMPANY.ntn}   GST: ${COMPANY.gst}`, rightX, y, {
      align: "right",
    });

    doc.setTextColor(...BLUE);
    doc.setFont("times", "bold").setFontSize(22);
    doc.text("QUOTATION", PAGE_W / 2, HEADER_H - 6, { align: "center" });

    doc.setDrawColor(...BLUE);
    line(MARGIN_X, HEADER_H - 4, PAGE_W - MARGIN_X, HEADER_H - 4);
  };

  // ---------------- Footer ----------------
  const drawFooter = (pageNumber: number, totalPages: number) => {
    const y = PAGE_H - FOOTER_H + 4;
    doc.setDrawColor(220, 220, 220);
    line(MARGIN_X, y - 2, PAGE_W - MARGIN_X, y - 2);

    doc
      .setFont("times", "normal")
      .setFontSize(8)
      .setTextColor(...GRAY_700);
    doc.text(
      `${COMPANY.address}  •  ${COMPANY.website}  •  ${COMPANY.phone}`,
      PAGE_W / 2,
      y + 2,
      { align: "center" }
    );

    doc.text(`Page ${pageNumber} of ${totalPages}`, PAGE_W - MARGIN_X, y + 2, {
      align: "right",
    });
  };

  drawHeader();

// ---------------- Meta (Two Column Layout) ----------------
const metaY = HEADER_H + 6;
const metaH = 32;
const metaW = (PAGE_W - 2 * MARGIN_X - 6) / 2; // gap of 6px between

// Left Card (Quote To)
doc.setFillColor(...BLUE_SOFT);
doc.roundedRect(MARGIN_X, metaY, metaW, metaH, 3, 3, "F");

// Right Card (Quotation Info)
doc.roundedRect(MARGIN_X + metaW + 6, metaY, metaW, metaH, 3, 3, "F");

// --- Quote To (Left) ---
doc.setFont("times", "bold").setFontSize(10).setTextColor(...BLUE);
doc.text("Quote To:", MARGIN_X + 6, metaY + 8);

doc.setFont("times", "normal").setFontSize(11).setTextColor(...GRAY_900);
doc.text(String(quotation.quoteTo || ""), MARGIN_X + 6, metaY + 16);

// --- Quotation Info (Right) ---
let infoY = metaY + 8;
const infoX = MARGIN_X + metaW + 12;
const info = [
  { label: "Quote #", value: String(quotation.quoteNo || "") },
  { label: "Date", value: new Date(quotation.quoteDate).toLocaleDateString() },
  { label: "Validity",value: `${quotation.validityDays ?? 30} Days`},
  { label: "Delivery", value: String(quotation.deliveryDays ?? "2 Weeks") },
];

info.forEach((m) => {
  doc.setFont("times", "bold").setFontSize(9).setTextColor(...GRAY_700);
  doc.text(`${m.label}:`, infoX, infoY);
  doc.setFont("times", "normal").setTextColor(...GRAY_900);
  doc.text(m.value, infoX + 28, infoY);
  infoY += 6;
});

// --- Table Start Position ---
const tableStartY = metaY + metaH + 6;

  autoTable(doc, {
    startY: tableStartY,
    head: [["#", "Description", "Unit", "Qty", "Unit Price", "Amount (PKR)"]],
    body: (quotation.items || []).map((item: QuotationItem, i: number) => {
      const qty = Number(item.quantity) || 0;
      const rate = Number(item.unitPrice) || 0;
      const amt = qty * rate;
      return [
        String(i + 1),
        item.description ?? "",
        item.unit ?? "",
        String(qty),
        rate.toLocaleString("en-PK"),
        amt.toLocaleString("en-PK"),
      ];
    }),
    theme: "grid",
    margin: { left: MARGIN_X, right: MARGIN_X },
    styles: {
    lineColor: [33, 33, 33],       // black borders
    textColor: [0, 0, 0],       // black text
    font: "times",
    fontSize: 10,
  },
    headStyles: {
      fillColor: BLUE,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      halign: "center", // keep headers centered
    },
    bodyStyles: {
      font: "times",
      fontSize: 10,
      textColor: [33, 33, 33], // dark table text (#212121)
      halign: "center",
      valign: "middle",
    },
    columnStyles: {
      0: { cellWidth: 10, halign: "center" },
      1: { cellWidth: 78, halign: "left" }, // description left
      2: { cellWidth: 18, halign: "center" }, // Unit centered
      3: { cellWidth: 16, halign: "center" }, // Qty centered
      4: { cellWidth: 30, halign: "center" }, // Rate right
      5: { cellWidth: 33, halign: "center", fontStyle: "bold" }, // Amount right
    },
    showHead: "firstPage", 
  });
  // ---------------- Totals ----------------
  const finalY = doc.lastAutoTable?.finalY ?? tableStartY;

  const subTotal = quotation.items.reduce(
    (acc, it) => acc + (Number(it.quantity) || 0) * (Number(it.unitPrice) || 0),
    0
  );
  const discountPercent = Number(quotation.discountPercent || 0);
  const discountAmount =
    quotation.discountAmount != null
      ? Number(quotation.discountAmount)
      : Number(((discountPercent / 100) * subTotal).toFixed(2));
  const grandTotal = Math.max(subTotal - discountAmount, 0);

  let blockY = finalY + 10;
  if (blockY + 60 > PAGE_H - FOOTER_H - 10) {
    doc.addPage();
    blockY = HEADER_H + 10;
  }

  const totalsX = PAGE_W - MARGIN_X - 85;
  // Show discount row only when a discount is actually applied
  const showDiscount = discountAmount > 0;
  const totalsHeight = showDiscount ? 34 : 24;

  doc.setFillColor(...GRAY_100);
  doc.roundedRect(totalsX, blockY, 85, totalsHeight, 3, 3, "F");

  doc
    .setFont("times", "normal")
    .setFontSize(10)
    .setTextColor(...GRAY_900);
  // Left/right justified inside totals box
  const labelX = totalsX + 6;
  const valueX = totalsX + 79; // align to right edge
  doc.text("Sub Total:", labelX, blockY + 10);
  doc.text(currency(subTotal), valueX, blockY + 10, { align: "right" });

  if (showDiscount) {
    doc.text(`Discount (${discountPercent}%):`, labelX, blockY + 18);
    doc.text(currency(discountAmount), valueX, blockY + 18, { align: "right" });
  }

  doc.setFont("times", "bold").setFontSize(11);
  const grandY = showDiscount ? blockY + 27 : blockY + 18;
  doc.text("Grand Total:", labelX, grandY);
  doc.text(currency(grandTotal), valueX, grandY, { align: "right" });

  // ---------------- Terms ----------------
  let termsY = blockY + totalsHeight + 10;
  if (termsY + 35 > PAGE_H - FOOTER_H - 10) {
    doc.addPage();
    termsY = HEADER_H + 10;
  }

  doc.setFillColor(...BLUE_SOFT);
  doc.roundedRect(MARGIN_X, termsY, PAGE_W - 2 * MARGIN_X, 8, 2, 2, "F");
  doc
    .setFont("times", "bold")
    .setFontSize(11)
    .setTextColor(...BLUE);
  doc.text("Terms & Conditions", MARGIN_X + 4, termsY + 6);

  const terms = [
    `This quotation is valid for ${quotation.validityDays} days from the date of issue.`,
    "Delivery starts after receipt of Purchase Order & advance (if applicable).",
    "Prices are in PKR and subject to change due to taxes or supplier pricing.",
    "Payment terms: 100% Advance.",
    "Warranty and support as per company policy.",
  ];
  let ty = termsY + 14;
  doc
    .setFont("times", "normal")
    .setFontSize(9)
    .setTextColor(...GRAY_700);
  terms.forEach((t, i) => {
    const wrapped = doc.splitTextToSize(
      `${i + 1}. ${t}`,
      PAGE_W - 2 * MARGIN_X - 6
    );
    doc.text(wrapped, MARGIN_X + 4, ty);
    ty += wrapped.length * 5;
  });
  

  const signY = Math.min(ty + 12, PAGE_H - FOOTER_H - 8);
  line(MARGIN_X, signY, MARGIN_X + 65, signY);
  doc
    .setFont("times", "italic")
    .setFontSize(9)
    .setTextColor(...GRAY_700);
  doc.text("Authorized Signature", MARGIN_X + 32.5, signY + 5, {
    align: "center",
  });
  // --- Add Stamp & Signature Images ---
try {
 const stampDataUrl = await loadImageAsDataURL(stampImg.src);
const signDataUrl = await loadImageAsDataURL(signImg.src);



  // Stamp (behind / slightly offset)
  doc.addImage(stampDataUrl, "PNG", MARGIN_X + 10, signY - 14, 20, 20);

  // Signature (on top, aligned with line)
  doc.addImage(signDataUrl, "PNG", MARGIN_X + 24, signY - 12, 50, 25);
} catch (e) {
  console.warn("Could not load stamp or signature image", e);
}


  // ---------------- Footers ----------------
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    drawFooter(i, totalPages);
  }

  doc.save(`${quotation.quoteNo}.pdf`);
}
