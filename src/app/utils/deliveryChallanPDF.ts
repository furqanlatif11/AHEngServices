import autoTable from "jspdf-autotable";
import stampImg from "./_images/AHEStamp.png";
import signImg from "./_images/furqan.png";

declare module "jspdf" {
  interface jsPDF {
    getNumberOfPages(): number;
    getCurrentPageInfo(): { pageNumber: number };
    lastAutoTable?: { finalY: number };
  }
}

interface DeliveryChallanItem {
  id: string;
  productId: string;
  quantity: number;
  unit: string;
  description?: string;
  product?: {
    name: string;
    productCode?: string;
  };
}

interface DeliveryChallan {
  id: string;
  challanNumber: string;
  challanDate: string;
  orderDate?: string;
  orderNumber?: string;
  referenceNumber?: string;
  clientName: string;
  clientContact?: string;
  deliveryAddress: string;
  deliveryDate?: string;
  deliveredBy?: string;
  receivedBy?: string;
  totalQuantity: number;
  dispatchMethod: "SELF" | "CARGO" | "DAEWOO" | "TCS" | "CUSTOM_TRANSPORT";
  purchaseOrder?: {
    poNumber: string;
    poDate: string;
  };
  items: DeliveryChallanItem[];
  createdAt?: string;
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

const DISPATCH_LABELS: Record<string, string> = {
  SELF: "Self Delivery",
  CARGO: "Cargo Service",
  DAEWOO: "Daewoo Express",
  TCS: "TCS Courier",
  CUSTOM_TRANSPORT: "Custom Transport",
};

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

export async function downloadDeliveryChallanPDF(
  challan: DeliveryChallan,
  logoPath = "/assets/images/aheLogo.png"
) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const PAGE_W = doc.internal.pageSize.getWidth();
  const PAGE_H = doc.internal.pageSize.getHeight();
  const MARGIN_X = 15;
  const HEADER_H = 42;
  const FOOTER_H = 20;

  // Load logo
  let logoDataUrl: string | undefined;
  try {
    logoDataUrl = await loadImageAsDataURL(logoPath);
  } catch {
    console.warn("Could not load logo");
  }

  const line = (x1: number, y1: number, x2: number, y2: number) =>
    doc.line(x1, y1, x2, y2);

  // ---------------- Header ----------------
  const drawHeader = () => {
    doc.setFillColor(...BLUE_SOFT);
    doc.rect(0, 0, PAGE_W, HEADER_H, "F");

    if (logoDataUrl) {
      doc.addImage(logoDataUrl, "PNG", MARGIN_X, 8, 40, 20);
    }

    // Company name and tagline centered
    doc.setTextColor(...GRAY_900);
    doc.setFont("times", "bold").setFontSize(24);
    doc.text(COMPANY.name, PAGE_W / 2, 16, { align: "center" });

    doc
      .setFont("times", "italic")
      .setFontSize(10)
      .setTextColor(...GRAY_700);
    doc.text(COMPANY.tagline, PAGE_W / 2, 22, { align: "center" });

    // Contact info on right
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

    // Document title on left under logo
    doc.setTextColor(...BLUE);
    doc.setFont("times", "bold").setFontSize(18);
    doc.text("DELIVERY CHALLAN", MARGIN_X, HEADER_H - 6);

    doc.setDrawColor(...BLUE);
    line(MARGIN_X, HEADER_H - 4, PAGE_W - MARGIN_X, HEADER_H - 4);
  };

  // ---------------- Footer ----------------
  const drawFooter = (pageNumber: number, totalPages: number) => {
    const y = PAGE_H - FOOTER_H + 4;

    // Note section
    doc.setFillColor(...BLUE_SOFT);
    doc.rect(MARGIN_X, y - 2, PAGE_W - 2 * MARGIN_X, 10, "F");

    doc
      .setFont("times", "italic")
      .setFontSize(8)
      .setTextColor(...GRAY_700);
    doc.text(
      "Note: Please verify all items upon receipt. Any discrepancies should be reported within 24 hours.",
      PAGE_W / 2,
      y + 3,
      { align: "center" }
    );

    // Separator line
    doc.setDrawColor(220, 220, 220);
    line(MARGIN_X, y + 8, PAGE_W - MARGIN_X, y + 8);

    // Company info
    doc
      .setFont("times", "normal")
      .setFontSize(8)
      .setTextColor(...GRAY_700);
    doc.text(
      `${COMPANY.address}  •  ${COMPANY.website}  •  ${COMPANY.phone}`,
      PAGE_W / 2,
      y + 12,
      { align: "center" }
    );

    doc.text(`Page ${pageNumber} of ${totalPages}`, PAGE_W - MARGIN_X, y + 12, {
      align: "right",
    });
  };

  drawHeader();

  // ---------------- Two Column Layout: Challan Info & Client Info ----------------
  const metaY = HEADER_H + 6;
  const metaH = 32;
  const colW = (PAGE_W - 2 * MARGIN_X - 6) / 2;

  // Left Card - Challan & Order Info
  doc.setFillColor(...BLUE_SOFT);
  doc.roundedRect(MARGIN_X, metaY, colW, metaH, 3, 3, "F");

  doc
    .setFont("times", "bold")
    .setFontSize(10)
    .setTextColor(...BLUE);
  doc.text("CHALLAN INFORMATION", MARGIN_X + 4, metaY + 7);

  let infoY = metaY + 14;
  const challanInfo = [
    { label: "DC No.", value: challan.challanNumber },
    {
      label: "Date",
      value: new Date(challan.challanDate).toLocaleDateString(),
    },
    {
      label: "PO No.",
      value: challan.purchaseOrder?.poNumber || "Direct Order",
    },

    {
      label: "Delivery",
      value: DISPATCH_LABELS[challan.dispatchMethod] || challan.dispatchMethod,
    },
  ];

  doc.setFont("times", "normal").setFontSize(9);
  challanInfo.forEach((item) => {
    doc.setTextColor(...GRAY_700);
    doc.text(`${item.label}:`, MARGIN_X + 4, infoY);
    doc.setTextColor(...GRAY_900);
    doc.text(item.value, MARGIN_X + 28, infoY);
    infoY += 5.5;
  });

  // Right Card - Client Info
  doc.setFillColor(...GRAY_100);
  doc.roundedRect(MARGIN_X + colW + 6, metaY, colW, metaH, 3, 3, "F");

  doc
    .setFont("times", "bold")
    .setFontSize(10)
    .setTextColor(...BLUE);
  doc.text("DELIVER TO", MARGIN_X + colW + 10, metaY + 7);

  doc
    .setFont("times", "bold")
    .setFontSize(12)
    .setTextColor(...GRAY_900);
  doc.text(challan.clientName, MARGIN_X + colW + 10, metaY + 15);

  // Wrap delivery address
  doc
    .setFont("times", "normal")
    .setFontSize(9)
    .setTextColor(...GRAY_700);
  const addressText = challan.deliveryAddress || "Address not provided";
  const wrappedAddress = doc.splitTextToSize(addressText, colW - 12);
  doc.text(wrappedAddress, MARGIN_X + colW + 10, metaY + 21);

  // ---------------- Items Table ----------------
  const tableStartY = metaY + metaH + 8;

  autoTable(doc, {
    startY: tableStartY,
    head: [["#", "Description", "Quantity"]],
    body: challan.items.map((item, i) => {
      // Only use description, not product name
      const description = item.description || "No description provided";

      return [String(i + 1), description, `${item.quantity} ${item.unit}`];
    }),
    theme: "grid",
    margin: { left: MARGIN_X, right: MARGIN_X },
    styles: {
      lineColor: [33, 33, 33],
      textColor: [0, 0, 0],
      font: "times",
      fontSize: 10,
    },
    headStyles: {
      fillColor: BLUE,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      halign: "center",
      fontSize: 11,
    },
    bodyStyles: {
      font: "times",
      fontSize: 10,
      textColor: [33, 33, 33],
      valign: "middle",
    },
    columnStyles: {
      0: {
        cellWidth: 12,
        halign: "center",
        fontStyle: "bold",
        fillColor: [250, 250, 250],
      },
      1: {
        cellWidth: 138,
        halign: "left",
        cellPadding: 3,
      },
      2: {
        cellWidth: 30,
        halign: "center",
        fontStyle: "bold",
        fillColor: [240, 246, 255],
      },
    },
    showHead: "firstPage",
  });

  // ---------------- Signature Section (Only Delivered By) ----------------
  const finalY = doc.lastAutoTable?.finalY ?? tableStartY;
  let signY = finalY + 15;

  // Check if we need space for signature
  if (signY + 25 > PAGE_H - FOOTER_H - 5) {
    doc.addPage();
    drawHeader();
    signY = HEADER_H + 15;
  }

  // Signature box
  const sigW = 70;
  const sigX = MARGIN_X;

  doc.setDrawColor(...GRAY_700);
  line(sigX, signY + 18, sigX + sigW, signY + 18);

  doc
    .setFont("times", "normal")
    .setFontSize(9)
    .setTextColor(...GRAY_700);
  doc.text("Authorized Signature", sigX + sigW / 2, signY + 23, {
    align: "center",
  });
  // Received By
  const receivedX = MARGIN_X + sigW + 10;
  line(receivedX, signY + 18, receivedX + sigW, signY + 18);

  doc
    .setFont("times", "normal")
    .setFontSize(9)
    .setTextColor(...GRAY_700);
  doc.text("Received By", receivedX + sigW / 2, signY + 23, {
    align: "center",
  });

 

  if (challan.deliveredBy) {
    doc
      .setFont("times", "bold")
      .setFontSize(10)
      .setTextColor(...GRAY_900);
    doc.text(challan.deliveredBy, sigX + sigW / 2, signY + 28, {
      align: "center",
    });
  }

  // Add stamp and signature
  try {
    const stampDataUrl = await loadImageAsDataURL(stampImg.src);
    const signDataUrl = await loadImageAsDataURL(signImg.src);

    // Stamp
    doc.addImage(stampDataUrl, "PNG", sigX + 8, signY + 2, 18, 18);
    // Signature
    doc.addImage(signDataUrl, "PNG", sigX + 18, signY + 4, 45, 22);
  } catch (e) {
    console.warn("Could not load stamp or signature image", e);
  }

  // ---------------- Apply Footers to All Pages ----------------
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    drawFooter(i, totalPages);
  }

  doc.save(`DC-${challan.challanNumber}.pdf`);
}
