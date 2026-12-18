import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  // Clave opcional: si defines APP_KEY en Vercel, la app la pedirá una vez.
  if (process.env.APP_KEY && req.headers['x-key'] !== process.env.APP_KEY) {
    return res.status(401).json({ error: 'Clave incorrecta' });
  }
  try {
    const b = req.body || {};
    if (req.method === 'GET') {
      const status = req.query.status === 'done' ? 'done' : 'pending';
      return res.json(await sql`SELECT * FROM tasks WHERE status = ${status} ORDER BY due NULLS LAST, id`);
    }
    if (req.method === 'POST') {
      const [row] = await sql`INSERT INTO tasks (title, due, recurrence) VALUES (${b.title}, ${b.due || null}, ${b.recurrence || null}) RETURNING *`;
      return res.status(201).json(row);
    }
    if (req.method === 'PUT') {
      const [row] = await sql`UPDATE tasks SET
        title  = COALESCE(${b.title ?? null}, title),
        due    = CASE WHEN ${'due' in b} THEN ${b.due || null}::timestamptz ELSE due END,
        recurrence = CASE WHEN ${'recurrence' in b} THEN ${b.recurrence || null}::text ELSE recurrence END,
        status = COALESCE(${b.status ?? null}, status)
        WHERE id = ${b.id} RETURNING *`;
      return res.json(row);
    }
    if (req.method === 'DELETE') {
      await sql`DELETE FROM tasks WHERE id = ${req.query.id}`;
      return res.json({ ok: true });
    }
    res.status(405).end();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
