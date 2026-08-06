import { createClient } from '@supabase/supabase-js';

// Local Database Client Proxy (Self-Hosted Local Persistence Fallback)

class LocalClientQueryBuilder {
  private table: string;
  private selectFields: string = '*';
  private conditions: Array<{ col: string; val: any; op: string }> = [];
  private orderOpts: { col: string; ascending: boolean } | null = null;
  private isSingle: boolean = false;
  private limitNum: number | null = null;
  private action: 'select' | 'update' | 'delete' | 'insert' | 'upsert' = 'select';
  private updateData: any = null;
  private insertData: any = null;
  private upsertData: any = null;
  private upsertOptions: any = null;

  constructor(table: string) {
    this.table = table;
  }

  select(fields = '*') {
    this.selectFields = fields;
    return this;
  }

  eq(col: string, val: any) {
    this.conditions.push({ col, val, op: 'eq' });
    return this;
  }

  neq(col: string, val: any) {
    this.conditions.push({ col, val, op: 'neq' });
    return this;
  }

  gt(col: string, val: any) {
    this.conditions.push({ col, val, op: 'gt' });
    return this;
  }

  gte(col: string, val: any) {
    this.conditions.push({ col, val, op: 'gte' });
    return this;
  }

  lt(col: string, val: any) {
    this.conditions.push({ col, val, op: 'lt' });
    return this;
  }

  lte(col: string, val: any) {
    this.conditions.push({ col, val, op: 'lte' });
    return this;
  }

  in(col: string, vals: any[]) {
    this.conditions.push({ col, val: vals, op: 'in' });
    return this;
  }

  is(col: string, val: any) {
    this.conditions.push({ col, val, op: 'is' });
    return this;
  }

  not(col: string, op: string, val: any) {
    this.conditions.push({ col, val, op: `not_${op}` });
    return this;
  }

  order(col: string, options?: { ascending?: boolean }) {
    this.orderOpts = { col, ascending: options?.ascending !== false };
    return this;
  }

  single() {
    this.isSingle = true;
    return this;
  }

  limit(n: number) {
    this.limitNum = n;
    return this;
  }

  update(data: any) {
    this.action = 'update';
    this.updateData = data;
    return this;
  }

  insert(data: any) {
    this.action = 'insert';
    this.insertData = data;
    return this;
  }

  upsert(data: any, options?: any) {
    this.action = 'upsert';
    this.upsertData = data;
    this.upsertOptions = options;
    return this;
  }

  delete() {
    this.action = 'delete';
    return this;
  }

  match(obj: Record<string, any>) {
    if (obj && typeof obj === 'object') {
      Object.entries(obj).forEach(([key, val]) => {
        this.eq(key, val);
      });
    }
    return this;
  }

  filter(col: string, op: string, val: any) {
    this.conditions.push({ col, val, op });
    return this;
  }

  or(_clause: string) {
    return this;
  }

  range(_from: number, _to: number) {
    return this;
  }

  async then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any) {
    try {
      let res: any;
      const eqs = this.conditions.filter(c => c.op === 'eq').map(c => ({ col: c.col, val: c.val }));

      if (this.action === 'update') {
        const fetchRes = await fetch('/api/db/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ table: this.table, data: this.updateData, eqs })
        });
        res = await fetchRes.json();
      } else if (this.action === 'delete') {
        const fetchRes = await fetch('/api/db/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ table: this.table, eqs })
        });
        res = await fetchRes.json();
      } else if (this.action === 'insert') {
        const fetchRes = await fetch('/api/db/insert', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ table: this.table, data: this.insertData })
        });
        res = await fetchRes.json();
      } else if (this.action === 'upsert') {
        const fetchRes = await fetch('/api/db/upsert', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ table: this.table, data: this.upsertData, options: this.upsertOptions })
        });
        res = await fetchRes.json();
      } else {
        const params = new URLSearchParams({
          table: this.table,
          select: this.selectFields,
          single: this.isSingle ? 'true' : 'false'
        });
        if (eqs.length > 0) params.append('eqs', JSON.stringify(eqs));
        if (this.orderOpts) params.append('order', JSON.stringify(this.orderOpts));

        const fetchRes = await fetch(`/api/db/select?${params.toString()}`);
        res = await fetchRes.json();
      }

      return onfulfilled ? onfulfilled(res) : res;
    } catch (err: any) {
      const errorRes = { data: null, error: { message: err.message } };
      return onfulfilled ? onfulfilled(errorRes) : errorRes;
    }
  }

  async catch(onrejected?: (reason: any) => any) {
    return this.then(undefined, onrejected);
  }
}

class LocalDatabaseClient {
  from(table: string) {
    return new LocalClientQueryBuilder(table);
  }

  storage = {
    from: (bucket: string) => ({
      upload: async (filePath: string, file: any) => {
        try {
          let buffer: ArrayBuffer;
          if (file instanceof Blob) {
            buffer = await file.arrayBuffer();
          } else {
            buffer = file;
          }
          const res = await fetch(`/api/db/storage/upload?filePath=${encodeURIComponent(filePath)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/octet-stream' },
            body: buffer
          });
          return await res.json();
        } catch (err: any) {
          return { data: null, error: { message: err.message } };
        }
      },
      getPublicUrl: (filePath: string) => {
        const cleanName = filePath.replace(/^\/+/, '');
        return { data: { publicUrl: `/uploads/${cleanName}` } };
      }
    })
  };

  channel(channelName: string) {
    const channelObj = {
      on: () => channelObj,
      subscribe: () => channelObj,
      unsubscribe: () => Promise.resolve('ok')
    };
    return channelObj;
  }

  removeChannel() {}

  async rpc(funcName: string, params?: any) {
    try {
      const res = await fetch('/api/db/rpc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ funcName, params })
      });
      return await res.json();
    } catch (err: any) {
      return { data: null, error: { message: err.message } };
    }
  }
}

const localClient = new LocalDatabaseClient();
let currentClient: any = localClient;

export function getSupabase(): any {
  return currentClient;
}

export function updateSupabaseConfig(url: string, key: string) {
  if (url && key) {
    try {
      currentClient = createClient(url, key);
    } catch (e) {
      console.warn('Failed to initialize official Supabase client:', e);
      currentClient = localClient;
    }
  } else {
    currentClient = localClient;
  }
}

// Check env variables on client load
const envUrl = (import.meta as any).env?.VITE_SUPABASE_URL || (import.meta as any).env?.NEXT_PUBLIC_SUPABASE_URL || (import.meta as any).env?.SUPABASE_URL;
const envKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || (import.meta as any).env?.NEXT_PUBLIC_SUPABASE_ANON_KEY || (import.meta as any).env?.SUPABASE_ANON_KEY;

if (envUrl && envKey) {
  updateSupabaseConfig(envUrl, envKey);
}

export const supabase: any = new Proxy({}, {
  get(_target, prop) {
    return (currentClient as any)[prop];
  }
});

export async function getAppConfig() {
  try {
    const res = await fetch(`/api/config?t=${Date.now()}`);
    const config = await res.json();
    if (config?.supabaseUrl && config?.supabaseKey) {
      updateSupabaseConfig(config.supabaseUrl, config.supabaseKey);
    }
    return config;
  } catch (e) {
    return {};
  }
}
