import {
  pgTable,
  text,
  timestamp,
  boolean,
  serial,
  integer,
  doublePrecision,
} from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- App tables ------------------------------------------------------------

// Global catalog of Shariah-screened digital assets (shared reference data,
// not user-scoped).
export const assets = pgTable('assets', {
  id: serial('id').primaryKey(),
  symbol: text('symbol').notNull().unique(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  price: doublePrecision('price').notNull(),
  change24h: doublePrecision('change24h').notNull().default(0),
  change7d: doublePrecision('change7d').notNull().default(0),
  marketCap: doublePrecision('marketCap').notNull().default(0),
  volume24h: doublePrecision('volume24h').notNull().default(0),
  stakingApr: doublePrecision('stakingApr').notNull().default(0),
  stakeable: boolean('stakeable').notNull().default(false),
  complianceStatus: text('complianceStatus').notNull().default('compliant'),
  complianceScore: integer('complianceScore').notNull().default(100),
  purificationRatio: doublePrecision('purificationRatio').notNull().default(0),
  description: text('description').notNull().default(''),
})

// Per-user cash balance (USD buying power).
export const wallets = pgTable('wallets', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  cashUsd: doublePrecision('cashUsd').notNull().default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

// Per-user asset holdings.
export const holdings = pgTable('holdings', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  symbol: text('symbol').notNull(),
  quantity: doublePrecision('quantity').notNull().default(0),
  avgCost: doublePrecision('avgCost').notNull().default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

// Per-user transaction ledger.
export const transactions = pgTable('transactions', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  type: text('type').notNull(), // buy | sell | stake | unstake | reward | deposit
  symbol: text('symbol'),
  quantity: doublePrecision('quantity').notNull().default(0),
  price: doublePrecision('price').notNull().default(0),
  amountUsd: doublePrecision('amountUsd').notNull().default(0),
  status: text('status').notNull().default('completed'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

// Per-user staking positions.
export const stakingPositions = pgTable('staking_positions', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  symbol: text('symbol').notNull(),
  amount: doublePrecision('amount').notNull().default(0),
  apr: doublePrecision('apr').notNull().default(0),
  rewardsEarned: doublePrecision('rewardsEarned').notNull().default(0),
  status: text('status').notNull().default('active'), // active | unstaked
  startedAt: timestamp('startedAt').notNull().defaultNow(),
})

// Per-user watchlist.
export const watchlist = pgTable('watchlist', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  symbol: text('symbol').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

// Per-user zakat records.
export const zakatRecords = pgTable('zakat_records', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  assetValue: doublePrecision('assetValue').notNull().default(0),
  cashValue: doublePrecision('cashValue').notNull().default(0),
  liabilities: doublePrecision('liabilities').notNull().default(0),
  nisabThreshold: doublePrecision('nisabThreshold').notNull().default(0),
  zakatableAmount: doublePrecision('zakatableAmount').notNull().default(0),
  zakatDue: doublePrecision('zakatDue').notNull().default(0),
  paid: boolean('paid').notNull().default(false),
  notes: text('notes').notNull().default(''),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export type Asset = typeof assets.$inferSelect
export type Holding = typeof holdings.$inferSelect
export type Transaction = typeof transactions.$inferSelect
export type StakingPosition = typeof stakingPositions.$inferSelect
export type ZakatRecord = typeof zakatRecords.$inferSelect
