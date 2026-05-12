import { NextRequest, NextResponse } from 'next/server';
import { getPurchases, createPurchase, Purchase } from '@/lib/notion';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get('startDate') || undefined;
    const endDate = searchParams.get('endDate') || undefined;
    const provider = searchParams.get('provider') || undefined;
    const merchant = searchParams.get('merchant') || undefined;

    const purchases = await getPurchases({
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      provider: provider || undefined,
      merchant: merchant || undefined,
    });

    return NextResponse.json(purchases);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch purchases' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: Omit<Purchase, 'id' | 'remaining'> = await request.json();

    // Basic validation
    if (!data.date || !data.provider || !data.custodyValue) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const id = await createPurchase(data);

    if (!id) {
      return NextResponse.json(
        { error: 'Failed to create purchase' },
        { status: 500 }
      );
    }

    return NextResponse.json({ id, ...data }, { status: 201 });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to create purchase' },
      { status: 500 }
    );
  }
}
