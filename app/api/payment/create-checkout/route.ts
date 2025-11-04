import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const priceIds = {
  Creator: {
    monthly: 'price_creator_monthly', // You'll need to create these in Stripe dashboard
    yearly: 'price_creator_yearly',
  },
  Team: {
    monthly: 'price_team_monthly',
    yearly: 'price_team_yearly',
  },
  Pro: {
    monthly: 'price_pro_monthly',
    yearly: 'price_pro_yearly',
  },
  Enterprise: {
    monthly: 'price_enterprise_monthly',
    yearly: 'price_enterprise_yearly',
  },
};

export async function POST(request: NextRequest) {
  try {
    const { plan, billingInterval } = await request.json();

    if (!plan || !billingInterval) {
      return NextResponse.json(
        { error: 'Missing plan or billing interval' },
        { status: 400 }
      );
    }

    const priceId = priceIds[plan as keyof typeof priceIds]?.[billingInterval as 'monthly' | 'yearly'];

    if (!priceId) {
      return NextResponse.json(
        { error: 'Invalid plan or billing interval' },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/pricing?canceled=true`,
      metadata: {
        plan,
        billingInterval,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}