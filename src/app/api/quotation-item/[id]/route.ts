// DELETE /api/quotation-item/[id]
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Item ID is required" }, { status: 400 });
    }

    const deletedItem = await prisma.quotationItem.delete({
      where: { id },
    });

    return NextResponse.json({
      message: "Item deleted successfully",
      deletedItem,
    });
  } catch (error) {
    console.error("Failed to delete quotation item:", error);
    return NextResponse.json(
      { error: "Failed to delete item" },
      { status: 500 }
    );
  }
}
