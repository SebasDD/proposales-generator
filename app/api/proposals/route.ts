// app/api/proposals/route.ts
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const session = await getServerSession();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      );
    }

    const proposals = await prisma.proposal.findMany({
      where: { userId: session.user.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(proposals);
  } catch (error) {
    return NextResponse.json(
      { error: "Error al obtener propuestas" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      );
    }

    const { title, clientName, clientEmail, items, template, color } =
      await request.json();

    const total = items.reduce(
      (sum: number, item: any) => sum + item.quantity * item.unitPrice,
      0
    );

    const proposal = await prisma.proposal.create({
      data: {
        userId: session.user.id,
        title,
        clientName,
        clientEmail,
        template,
        color,
        total,
        items: {
          create: items,
        },
      },
      include: { items: true },
    });

    return NextResponse.json(proposal, { status: 201 });
  } catch (error) {
    console.error("Create proposal error:", error);
    return NextResponse.json(
      { error: "Error al crear propuesta" },
      { status: 500 }
    );
  }
}
