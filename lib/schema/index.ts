import {
  pgTable, text, uuid, integer, smallint, numeric, boolean,
  date, timestamp, jsonb, primaryKey, uniqueIndex, index,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  displayName: text('display_name'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const lawns = pgTable(
  'lawns',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    zip: text('zip').notNull(),
    city: text('city'),
    lat: numeric('lat', { precision: 8, scale: 5 }),
    lng: numeric('lng', { precision: 8, scale: 5 }),
    sizeSqft: integer('size_sqft'),
    grassType: text('grass_type').notNull().default('bermuda'),
    hocInches: numeric('hoc_inches', { precision: 3, scale: 2 }),
    mowerType: text('mower_type'),
    firstFrost: date('first_frost'),
    lastFrost: date('last_frost'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    userUniq: uniqueIndex('lawns_user_uniq').on(t.userId),
    userIdx: index('lawns_user_idx').on(t.userId),
  })
);

export const taskTemplates = pgTable(
  'task_templates',
  {
    id: text('id').primaryKey(),
    grassType: text('grass_type').notNull(),
    month: smallint('month').notNull(),
    title: text('title').notNull(),
    category: text('category').notNull(),
    urgency: text('urgency').notNull(),
    icon: text('icon'),
    blurb: text('blurb').notNull(),
    why: text('why'),
    duration: text('duration'),
    productKey: text('product_key'),
    soilTempMin: smallint('soil_temp_min'),
    soilTempMax: smallint('soil_temp_max'),
    greenUpPct: numeric('green_up_pct', { precision: 3, scale: 2 }),
  },
  (t) => ({
    grassMonth: index('task_templates_grass_month_idx').on(t.grassType, t.month),
  })
);

export const userTasks = pgTable(
  'user_tasks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    templateId: text('template_id').notNull().references(() => taskTemplates.id),
    month: smallint('month').notNull(),
    year: smallint('year').notNull(),
    status: text('status').notNull().default('pending'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    note: text('note'),
    photoUrl: text('photo_url'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    uniq: uniqueIndex('user_tasks_uniq').on(t.userId, t.templateId, t.month, t.year),
    userMonth: index('user_tasks_user_month_idx').on(t.userId, t.year, t.month),
    statusIdx: index('user_tasks_status_idx').on(t.userId, t.status),
  })
);

export const journalEntries = pgTable(
  'journal_entries',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    photoUrl: text('photo_url'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    userIdx: index('journal_user_idx').on(t.userId, t.createdAt),
  })
);

export const products = pgTable('products', {
  key: text('key').primaryKey(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  blurb: text('blurb'),
  brand: text('brand'),
  kind: text('kind'),
  price: text('price'),
  whenToUse: text('when_to_use'),
  notes: text('notes'),
  amazonUrl: text('amazon_url'),
  domyownUrl: text('domyown_url'),
});

export const weatherSnapshots = pgTable(
  'weather_snapshots',
  {
    zip: text('zip').notNull(),
    capturedAt: timestamp('captured_at', { withTimezone: true }).notNull().defaultNow(),
    soilTempF: numeric('soil_temp_f', { precision: 4, scale: 1 }),
    airTempF: numeric('air_temp_f', { precision: 4, scale: 1 }),
    precipIn: numeric('precip_in', { precision: 4, scale: 2 }),
    raw: jsonb('raw'),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.zip, t.capturedAt] }),
    zipRecent: index('weather_zip_recent_idx').on(t.zip, t.capturedAt),
  })
);

export const notificationPrefs = pgTable('notification_prefs', {
  userId: text('user_id').primaryKey().references(() => users.id, { onDelete: 'cascade' }),
  emailWeekly: boolean('email_weekly').notNull().default(true),
  emailAlerts: boolean('email_alerts').notNull().default(true),
  digestDay: smallint('digest_day').notNull().default(0),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export type User = typeof users.$inferSelect;
export type Lawn = typeof lawns.$inferSelect;
export type TaskTemplate = typeof taskTemplates.$inferSelect;
export type UserTask = typeof userTasks.$inferSelect;
export type Product = typeof products.$inferSelect;
