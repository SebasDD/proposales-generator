// app/api/payments/checkout/route.ts
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { MercadoPagoConfig, Preference } from "mercadopago";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  try {
    const session = await getServerSession();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      );
    }

    const { provider, plan } = await request.json();

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Usuario no encontrado" },
        { status: 404 }
      );
    }

    if (provider === "stripe") {
      const checkoutSession = await stripe.checkout.sessions.create({
        customer_email: user.email,
        line_items: [
          {
            price_data: {
              currency: "mxn",
              product_data: {
                name: "ProposalesAI Pro",
                description: "Acceso ilimitado a todas las funciones",
              },
              unit_amount: 9900, // $99 MXN en centavos
            },
            quantity: 1,
          },
        ],
        mode: "subscription",
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=success`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=cancelled`,
      });

      return NextResponse.json({
        sessionId: checkoutSession.id,
        url: checkoutSession.url,
      });
    }

    if (provider === "mercadopago") {
      const client = new MercadoPagoConfig({
        accessToken: process.env.MP_ACCESS_TOKEN!,
      });

      const preference = new Preference(client);

      const mpPreference = await preference.create({
        body: {
          items: [
            {
              id: "pro-plan",
              title: "ProposalesAI Pro",
              description: "Acceso ilimitado a todas las funciones",
              quantity: 1,
              unit_price: 99,
              currency_id: "MXN",
            },
          ],
          payer: {
            email: user.email,
          },
          back_urls: {
            success: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=success`,
            failure: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=failed`,
            pending: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=pending`,
          },
          auto_return: "approved",
        },
      });

      return NextResponse.json({
        preferenceId: mpPreference.id,
        url: mpPreference.init_point,
      });
    }

    return NextResponse.json(
      { error: "Proveedor no válido" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Error al procesar pago" },
      { status: 500 }
    );
  }
}
