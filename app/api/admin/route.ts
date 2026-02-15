import { NextResponse } from 'next/server';
import { fetchTableData, updateRecord, createRecord } from '@/lib/feishu';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  try {
    if (type === 'news') {
      const data = await fetchTableData('news');
      return NextResponse.json(data.data?.items || []);
    } else if (type === 'sources') {
      const data = await fetchTableData('sources');
      return NextResponse.json(data.data?.items || []);
    }
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  // Update status (Draft -> Published)
  try {
    const body = await request.json();
    const { recordId, status } = body;
    
    if (!recordId || !status) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    const res = await updateRecord('news', recordId, { Status: status });
    return NextResponse.json(res);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  // Add new source
  try {
    const body = await request.json();
    const { name, url, type } = body;
    
    if (!name || !url) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    const res = await createRecord('sources', { 
      Name: name, 
      URL: { link: url, text: url },
      Type: type || "RSS",
      Enabled: true
    });
    return NextResponse.json(res);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
