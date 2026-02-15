import { NextResponse } from 'next/server';

const APP_ID = process.env.FEISHU_APP_ID;
const APP_SECRET = process.env.FEISHU_APP_SECRET;
const APP_TOKEN = "KiHob6PmAaiBN9sDa79cetGOnzg"; // Your Base Token

// Table IDs from your Bitable
const TABLE_IDS = {
  news: "tblOpnKT9F4APFsk",
  sources: "tblaKbxJJ9WRlKhj"
};

let cachedToken: string | null = null;
let tokenExpiry: number = 0;

async function getTenantToken() {
  if (cachedToken && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  if (!APP_ID || !APP_SECRET) {
    console.error("⚠️ Missing Feishu Credentials! Please set FEISHU_APP_ID and FEISHU_APP_SECRET.");
    // For demo purposes, we might return a dummy token or throw, but here we throw to alert the user.
    throw new Error("Missing FEISHU_APP_ID or FEISHU_APP_SECRET in .env.local");
  }

  const res = await fetch("https://open.feishu.cn/open-apis/auth/v3/tenant_access_token_internal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      "app_id": APP_ID,
      "app_secret": APP_SECRET
    })
  });

  const data = await res.json();
  if (data.code !== 0) {
    throw new Error(`Feishu Auth Failed: ${data.msg}`);
  }

  cachedToken = data.tenant_access_token;
  tokenExpiry = Date.now() + (data.expire * 1000) - 60000; // Buffer 1 min
  return cachedToken;
}

export async function fetchTableData(tableKey: 'news' | 'sources') {
  try {
    const token = await getTenantToken();
    const tableId = TABLE_IDS[tableKey];
    
    const res = await fetch(`https://open.feishu.cn/open-apis/bitable/v1/apps/${APP_TOKEN}/tables/${tableId}/records?page_size=100`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    
    return await res.json();
  } catch (e) {
    console.error("Feishu API Error:", e);
    return { data: { items: [] }, error: e };
  }
}

export async function createRecord(tableKey: 'news' | 'sources', fields: any) {
  const token = await getTenantToken();
  const tableId = TABLE_IDS[tableKey];

  const res = await fetch(`https://open.feishu.cn/open-apis/bitable/v1/apps/${APP_TOKEN}/tables/${tableId}/records`, {
    method: "POST",
    headers: { 
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ fields })
  });
  
  return await res.json();
}

export async function updateRecord(tableKey: 'news' | 'sources', recordId: string, fields: any) {
  const token = await getTenantToken();
  const tableId = TABLE_IDS[tableKey];

  const res = await fetch(`https://open.feishu.cn/open-apis/bitable/v1/apps/${APP_TOKEN}/tables/${tableId}/records/${recordId}`, {
    method: "PUT",
    headers: { 
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ fields })
  });
  
  return await res.json();
}
