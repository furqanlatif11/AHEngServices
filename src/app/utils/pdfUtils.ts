import autoTable from "jspdf-autotable";
import { Quotation, QuotationItem } from "@/types/quotation";
const COMPANY = {
  name: "A.H. Engineering Services",
  address: "123 Industrial Road, Lahore, Pakistan",
  phone: "+92 300 1234567",
  email: "info@ahengineering.com",
  ntn: "1234567-8",
  gst: "9876543-1",
};

async function loadImageAsDataURL(src: string): Promise<string> {
  const res = await fetch(src);
  const blob = await res.blob();
  return await new Promise<string>((resolve, reject) => {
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
  const doc = new jsPDF();

  // --- FONT ---
  doc.setFont("times", "normal");

  // Load logo
  let logoDataUrl: string | undefined;
  try {
    logoDataUrl = await loadImageAsDataURL(logoPath);
  } catch (e) {
    console.warn("Logo load failed", e);
  }

  // === HEADER LEFT ===
  doc.setFontSize(20).setFont("times", "bold");
  doc.text(COMPANY.name, 15, 20);

  if (logoDataUrl) doc.addImage(logoDataUrl, "PNG", 15, 25, 35, 18);

  doc.setFontSize(11).setFont("times", "normal");
  doc.text(`NTN: ${COMPANY.ntn}   GST: ${COMPANY.gst}`, 15, 50);
  doc.text(COMPANY.address, 15, 58);
  doc.text(`Phone: ${COMPANY.phone}   Email: ${COMPANY.email}`, 15, 66);

  // === HEADER RIGHT ===
  doc.setFontSize(22).setFont("times", "bold");
  doc.text("QUOTATION", 200, 20, { align: "right" });

  const metaStartX = 145;
  const metaStartY = 30;
  const boxWidth = 60;
  const boxHeight = 8; // smaller
  const metaData = [
    {
      label: "Date",
      value: new Date(quotation.quoteDate).toLocaleDateString(),
    },
    { label: "Quote #", value: quotation.quoteNo },
    { label: "Validity", value: quotation.validityDays ?? "30 Days" },
    { label: "Delivery", value: quotation.deliveryDays ?? "2 Weeks" },
  ];

  doc.setFontSize(9);
  metaData.forEach((m, i) => {
    const y = metaStartY + i * (boxHeight + 2);
    doc.setDrawColor(0, 86, 210);
    doc.setFillColor(240, 245, 255);
    doc.roundedRect(metaStartX, y, boxWidth, boxHeight, 2, 2, "FD");

    doc.setFont("times", "bold");
    doc.text(m.label + ":", metaStartX + 2, y + 6);
    doc.setFont("times", "normal");
    doc.text(String(m.value), metaStartX + 25, y + 6);
  });

  // === CLIENT INFO ===
  const clientBoxY = 85;
  doc.setFillColor(0, 86, 210);
  doc.roundedRect(15, clientBoxY, 90, 8, 2, 2, "F");
  doc.setFontSize(11).setFont("times", "bold").setTextColor(255, 255, 255);
  doc.text("Client Information", 20, clientBoxY + 6); // aligned left

  doc.setFont("times", "normal").setTextColor(0, 0, 0);
  doc.text(quotation.quoteTo, 20, clientBoxY + 16);

  // === ITEMS TABLE ===
  const tableY = clientBoxY + 25;
  autoTable(doc, {
    startY: tableY,
    head: [["Sr#", "Description", "Unit", "Qty", "Unit Price", "Total Price"]],
    body: quotation.items.map((item: QuotationItem, i: number) => {
      const qty = Number(item.quantity) || 0;
      const price = Number(item.unitPrice) || 0;
      const total = qty * price;
      return [
        i + 1,
        item.description ?? "",
        item.unit ?? "",
        qty.toString(),
        price.toLocaleString(),
        total.toLocaleString(),
      ];
    }),
    theme: "grid",
    headStyles: {
      fillColor: [0, 86, 210],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      halign: "center",
      valign: "middle",
    },
    alternateRowStyles: { fillColor: [245, 245, 245] },
    styles: { font: "times", fontSize: 10, halign: "center", valign: "middle" },
    columnStyles: {
      0: { cellWidth: 12 },
      1: { cellWidth: 80, halign: "left" }, // Description left aligned
      2: { cellWidth: 20 },
      3: { cellWidth: 20 },
      4: { cellWidth: 28 },
      5: { cellWidth: 30 },
    },
  });

  // === TOTALS ===
  const finalY =
    (doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 80;
  const subTotal = quotation.items.reduce(
    (acc: number, item: QuotationItem) =>
      acc + (Number(item.unitPrice) || 0) * (Number(item.quantity) || 0),
    0
  );
  const discountPercent = quotation.discountPercent ?? 0;
  const discountAmount = quotation.discountAmount ?? 0;
  const grandTotal = subTotal - discountAmount;

  doc.setFontSize(11).setFont("times", "bold");
  doc.text(`Sub Total: PKR ${subTotal.toLocaleString()}`, 200, finalY + 10, {
    align: "right",
  });
  doc.text(
    `Discount (${discountPercent}%): PKR ${discountAmount.toLocaleString()}`,
    200,
    finalY + 18,
    { align: "right" }
  );
  doc.text(
    `Grand Total: PKR ${grandTotal.toLocaleString()}`,
    200,
    finalY + 26,
    { align: "right" }
  );

  // === AUTHORIZED SIGNATURE ===
  const signY = finalY + 50;
  doc.setFont("times", "normal").setFontSize(11);
  doc.line(15, signY, 80, signY); // underline
  doc.text("Authorized By", 47, signY + 6, { align: "center" });

  // Save
  doc.save(`Quotation-${quotation.quoteNo}.pdf`);
}
