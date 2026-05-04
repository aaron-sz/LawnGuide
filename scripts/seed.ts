import 'dotenv/config';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../lib/schema';
import { BERMUDA_SCHEDULE, PRODUCTS } from '../lib/schedule';

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL not set');

  const pool = new Pool({ connectionString: url });
  const db = drizzle(pool, { schema });

  console.log(`Seeding ${PRODUCTS.length} products...`);
  for (const p of PRODUCTS) {
    await db
      .insert(schema.products)
      .values({
        key: p.key,
        name: p.name,
        category: p.category,
        brand: p.brand,
        kind: p.kind,
        price: p.price,
        blurb: p.blurb,
        whenToUse: p.whenToUse,
        notes: p.notes,
      })
      .onConflictDoUpdate({
        target: schema.products.key,
        set: {
          name: p.name,
          category: p.category,
          brand: p.brand,
          kind: p.kind,
          price: p.price,
          blurb: p.blurb,
          whenToUse: p.whenToUse,
          notes: p.notes,
        },
      });
  }

  console.log(`Seeding ${BERMUDA_SCHEDULE.length} task templates...`);
  for (const t of BERMUDA_SCHEDULE) {
    await db
      .insert(schema.taskTemplates)
      .values({
        id: t.id,
        grassType: 'bermuda',
        month: t.month,
        title: t.title,
        category: t.cat,
        urgency: t.urgency,
        icon: t.icon,
        blurb: t.blurb,
        why: t.why,
        duration: t.duration,
        productKey: t.product ?? null,
        soilTempMin: t.soilTempMin ?? null,
        soilTempMax: t.soilTempMax ?? null,
        greenUpPct: t.greenUpPct?.toString() ?? null,
      })
      .onConflictDoUpdate({
        target: schema.taskTemplates.id,
        set: {
          title: t.title,
          category: t.cat,
          urgency: t.urgency,
          icon: t.icon,
          blurb: t.blurb,
          why: t.why,
          duration: t.duration,
          productKey: t.product ?? null,
          soilTempMin: t.soilTempMin ?? null,
          soilTempMax: t.soilTempMax ?? null,
          greenUpPct: t.greenUpPct?.toString() ?? null,
        },
      });
  }

  console.log('Seed complete.');
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
