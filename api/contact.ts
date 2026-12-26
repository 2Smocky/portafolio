// Función de servidor (Vercel): recibe el formulario y te lo envía con Resend.
// Tu dirección vive solo en la variable CONTACT_TO; nunca llega al navegador.
declare const process: { env: Record<string, string | undefined> };

const LIMIT = { name: 80, email: 160, message: 4000 };
// Resto de campos: [nombre, etiqueta en tu correo, máximo, obligatorio].
const EXTRA: [string, string, number, boolean][] = [
  ['area', 'Área', 80, true], ['category', 'Categoría', 80, true], ['stage', 'Estado', 80, true], ['timeline', 'Plazo', 80, true],
  ['budget', 'Presupuesto', 80, false], ['link', 'Enlace', 300, false], ['company', 'Empresa', 100, false], ['phone', 'Teléfono', 40, false], ['language', 'Idioma', 20, false],
];
const WINDOW = 10 * 60_000;
const MAX = 5;
// Freno básico por instancia; no sustituye al firewall del alojamiento.
const hits = new Map<string, number[]>();

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store' } });

const tooMany = (ip: string) => {
  const now = Date.now();
  for (const [key, times] of hits) if (now - times.at(-1)! > WINDOW) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW);
  if (recent.length >= MAX) return true;
  hits.set(ip, [...recent, now]);
  return false;
};

export async function POST(request: Request): Promise<Response> {
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return reply(403, 'origin');
  if (Number(request.headers.get('content-length') ?? 0) > 30_000) return reply(413, 'size');

  let data: FormData;
  try { data = await request.formData(); } catch { return reply(400, 'invalid'); }
  const field = (key: string) => String(data.get(key) ?? '').trim();

  // Campo trampa: las personas no lo ven. Al robot se le responde como si todo fuera bien.
  if (field('website')) return reply(200);

  const line = (key: string) => field(key).replace(/\s+/g, ' ');
  const name = line('name');
  const email = field('email');
  const message = field('message');
  if (!name || name.length > LIMIT.name || message.length < 20 || message.length > LIMIT.message
    || email.length > LIMIT.email || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)
    || EXTRA.some(([key, , max, required]) => line(key).length > max || (required && !line(key)))) return reply(422, 'invalid');

  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from = 'Portafolio <onboarding@resend.dev>' } = process.env;
  if (!key || !to) {
    console.error('Contacto: faltan RESEND_API_KEY o CONTACT_TO.');
    return reply(503, 'config');
  }
  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local')) return reply(429, 'limit');

  const project = ['area', 'category', 'stage', 'timeline', 'budget', 'link'];
  const row = ([key, label]: typeof EXTRA[number]) => `${label}: ${line(key) || 'No indicado'}`;
  const text = [
    'EL PROYECTO', ...EXTRA.filter(([key]) => project.includes(key)).map(row),
    '', 'DETALLES', message,
    '', 'CONTACTO', `Nombre: ${name}`, `Correo: ${email}`, ...EXTRA.filter(([key]) => !project.includes(key)).map(row),
  ].join('\n');

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `${line('area')}: ${line('category')} (${name})`, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (sent.ok) return reply(200);
    console.error('Contacto: Resend respondió', sent.status);
  } catch (error) {
    console.error('Contacto: no se pudo enviar.', (error as Error).name);
  }
  return reply(502, 'send');
}
