import { NextRequest, NextResponse } from 'next/server';
import { getCustodyRecords, closeCustody } from '@/lib/notion';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const provider = searchParams.get('provider') || undefined;

    const records = await getCustodyRecords(provider || undefined);

    return NextResponse.json(records);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch custody records' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { recordIds } = await request.json();

    if (!recordIds || !Array.isArray(recordIds) || recordIds.length === 0) {
      return NextResponse.json(
        { error: 'Invalid recordIds' },
        { status: 400 }
      );
    }

    const success = await closeCustody(recordIds);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to close custody records' },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: 'Custody records closed successfully' });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to close custody records' },
      { status: 500 }
    );
  }
}
