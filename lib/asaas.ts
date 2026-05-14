const BASE_URL = "https://api.asaas.com/v3";

async function req<T = unknown>(path: string, method = "GET", body?: object): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      "access_token": process.env.ASAAS_API_KEY!,
      "User-Agent": "Propagare-Studio/1.0",
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Asaas ${method} ${path} → ${res.status}: ${err}`);
  }

  return res.json() as Promise<T>;
}

// ─── Tipos ───────────────────────────────────────────────────────────────────

export interface AsaasCustomer {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface AsaasPayment {
  id: string;
  status: string;
  value: number;
  billingType: string;
  invoiceUrl: string;
  externalReference?: string;
  pixTransaction?: { qrCode: { payload: string; encodedImage: string } } | null;
}

export interface AsaasPixQrCode {
  encodedImage: string; // base64
  payload: string;      // copia-e-cola
  expirationDate: string;
}

// ─── Clientes ────────────────────────────────────────────────────────────────

export async function findOrCreateCustomer(data: {
  name: string;
  email: string;
  phone?: string;
  cpfCnpj?: string;
}): Promise<AsaasCustomer> {
  const search = await req<{ data: AsaasCustomer[] }>(
    `/customers?email=${encodeURIComponent(data.email)}&limit=1`
  );

  if (search.data?.length > 0) return search.data[0];

  return req<AsaasCustomer>("/customers", "POST", {
    name: data.name,
    email: data.email,
    phone: data.phone?.replace(/\D/g, ""),
    cpfCnpj: data.cpfCnpj?.replace(/\D/g, "") || undefined,
    notificationDisabled: false,
  });
}

// ─── Cobranças ───────────────────────────────────────────────────────────────

export async function createPayment(data: {
  customerId: string;
  value: number;
  description: string;
  bookingId: string;
  dueDate?: string;
}): Promise<AsaasPayment> {
  const due = data.dueDate ?? formatDueDate(1);

  return req<AsaasPayment>("/payments", "POST", {
    customer: data.customerId,
    billingType: "UNDEFINED", // cliente escolhe PIX ou cartão na página do Asaas
    value: Number(data.value.toFixed(2)),
    dueDate: due,
    description: data.description,
    externalReference: data.bookingId,
    postalService: false,
  });
}

export async function getPixQrCode(paymentId: string): Promise<AsaasPixQrCode> {
  return req<AsaasPixQrCode>(`/payments/${paymentId}/pixQrCode`);
}

export async function getPayment(paymentId: string): Promise<AsaasPayment> {
  return req<AsaasPayment>(`/payments/${paymentId}`);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDueDate(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split("T")[0];
}
