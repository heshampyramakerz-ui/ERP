import { Client } from '@notionhq/client';

const notion = new Client({
  auth: process.env.NEXT_PUBLIC_NOTION_TOKEN,
});

export const notionDatabaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID || '';

export interface Purchase {
  id: string;
  date: string;
  provider: string;
  custodyValue: number;
  purchaseItems: string;
  merchantName: string;
  purchaseRequest: string;
  invoiceNumber: string;
  entryPermitNumber: string;
  total: number;
  spent: number;
  remaining: number;
  notes: string;
  status: 'Open' | 'Closed';
}

export async function getPurchases(
  filters?: {
    startDate?: string;
    endDate?: string;
    provider?: string;
    merchant?: string;
  }
): Promise<Purchase[]> {
  try {
    let filter: any = {};

    if (filters?.startDate || filters?.endDate) {
      filter.and = [];
      if (filters.startDate) {
        filter.and.push({
          property: 'التاريخ',
          date: { on_or_after: filters.startDate },
        });
      }
      if (filters.endDate) {
        filter.and.push({
          property: 'التاريخ',
          date: { on_or_before: filters.endDate },
        });
      }
    }

    const response = await notion.databases.query({
      database_id: notionDatabaseId,
      filter: Object.keys(filter).length > 0 ? filter : undefined,
    });

    return response.results.map((item: any) => ({
      id: item.id,
      date: item.properties['التاريخ']?.date?.start || '',
      provider: item.properties['مورد العهدة']?.select?.name || '',
      custodyValue: item.properties['قيمة العهدة']?.number || 0,
      purchaseItems: item.properties['المشتريات']?.rich_text?.[0]?.plain_text || '',
      merchantName: item.properties['اسم التاجر']?.rich_text?.[0]?.plain_text || '',
      purchaseRequest: item.properties['طلب الشراء']?.rich_text?.[0]?.plain_text || '',
      invoiceNumber: item.properties['رقم الفاتورة']?.rich_text?.[0]?.plain_text || '',
      entryPermitNumber: item.properties['رقم إذن الدخول']?.rich_text?.[0]?.plain_text || '',
      total: item.properties['الإجمالي/المصروف']?.number || 0,
      spent: item.properties['المصروف']?.number || 0,
      remaining: item.properties['المتبقي']?.formula?.number || 0,
      notes: item.properties['ملاحظات']?.rich_text?.[0]?.plain_text || '',
      status: item.properties['الحالة']?.select?.name || 'Open',
    }));
  } catch (error) {
    console.error('Error fetching purchases:', error);
    return [];
  }
}

export async function createPurchase(data: Omit<Purchase, 'id' | 'remaining'>): Promise<string | null> {
  try {
    const response = await notion.pages.create({
      parent: { database_id: notionDatabaseId },
      properties: {
        'التاريخ': {
          date: { start: data.date },
        },
        'مورد العهدة': {
          select: { name: data.provider },
        },
        'قيمة العهدة': {
          number: data.custodyValue,
        },
        'المشتريات': {
          rich_text: [{ text: { content: data.purchaseItems } }],
        },
        'اسم التاجر': {
          rich_text: [{ text: { content: data.merchantName } }],
        },
        'طلب الشراء': {
          rich_text: [{ text: { content: data.purchaseRequest } }],
        },
        'رقم الفاتورة': {
          rich_text: [{ text: { content: data.invoiceNumber } }],
        },
        'رقم إذن الدخول': {
          rich_text: [{ text: { content: data.entryPermitNumber } }],
        },
        'الإجمالي/المصروف': {
          number: data.total,
        },
        'المصروف': {
          number: data.spent,
        },
        'ملاحظات': {
          rich_text: [{ text: { content: data.notes } }],
        },
        'الحالة': {
          select: { name: data.status },
        },
      },
    });

    return response.id;
  } catch (error) {
    console.error('Error creating purchase:', error);
    return null;
  }
}

export async function getCustodyRecords(provider?: string): Promise<Purchase[]> {
  try {
    let filter: any = {
      property: 'الحالة',
      select: { equals: 'Open' },
    };

    if (provider) {
      filter = {
        and: [
          {
            property: 'مورد العهدة',
            select: { equals: provider },
          },
          {
            property: 'الحالة',
            select: { equals: 'Open' },
          },
        ],
      };
    }

    const response = await notion.databases.query({
      database_id: notionDatabaseId,
      filter,
    });

    return response.results.map((item: any) => ({
      id: item.id,
      date: item.properties['التاريخ']?.date?.start || '',
      provider: item.properties['مورد العهدة']?.select?.name || '',
      custodyValue: item.properties['قيمة العهدة']?.number || 0,
      purchaseItems: item.properties['المشتريات']?.rich_text?.[0]?.plain_text || '',
      merchantName: item.properties['اسم التاجر']?.rich_text?.[0]?.plain_text || '',
      purchaseRequest: item.properties['طلب الشراء']?.rich_text?.[0]?.plain_text || '',
      invoiceNumber: item.properties['رقم الفاتورة']?.rich_text?.[0]?.plain_text || '',
      entryPermitNumber: item.properties['رقم إذن الدخول']?.rich_text?.[0]?.plain_text || '',
      total: item.properties['الإجمالي/المصروف']?.number || 0,
      spent: item.properties['المصروف']?.number || 0,
      remaining: item.properties['المتبقي']?.formula?.number || 0,
      notes: item.properties['ملاحظات']?.rich_text?.[0]?.plain_text || '',
      status: 'Open',
    }));
  } catch (error) {
    console.error('Error fetching custody records:', error);
    return [];
  }
}

export async function closeCustody(recordIds: string[]): Promise<boolean> {
  try {
    for (const id of recordIds) {
      await notion.pages.update({
        page_id: id,
        properties: {
          'الحالة': {
            select: { name: 'Closed' },
          },
        },
      });
    }
    return true;
  } catch (error) {
    console.error('Error closing custody:', error);
    return false;
  }
}
