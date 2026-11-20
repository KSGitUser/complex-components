import { createElement } from 'react'
import type { TTableColumn, TTableDataSource } from './table.react'

export type Stock = {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: string
  marketCap: string
  peRatio: number
}

const MOCK_DATA: Stock[] = [
  {
    id: '1',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 150.0,
    change: 1.5,
    changePercent: 1.01,
    volume: '100M',
    marketCap: '2.5T',
    peRatio: 25.5,
  },
  {
    id: '2',
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 2800.0,
    change: -15.0,
    changePercent: -0.53,
    volume: '1.5M',
    marketCap: '1.9T',
    peRatio: 28.1,
  },
  {
    id: '3',
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 300.0,
    change: 2.0,
    changePercent: 0.67,
    volume: '25M',
    marketCap: '2.3T',
    peRatio: 35.2,
  },
  {
    id: '4',
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 3400.0,
    change: 10.0,
    changePercent: 0.29,
    volume: '3M',
    marketCap: '1.7T',
    peRatio: 60.5,
  },
  {
    id: '5',
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 750.0,
    change: -5.0,
    changePercent: -0.66,
    volume: '20M',
    marketCap: '750B',
    peRatio: 120.0,
  },
  {
    id: '6',
    symbol: 'FB',
    name: 'Meta Platforms',
    price: 330.0,
    change: 3.0,
    changePercent: 0.92,
    volume: '15M',
    marketCap: '900B',
    peRatio: 24.0,
  },
  {
    id: '7',
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 220.0,
    change: 4.0,
    changePercent: 1.85,
    volume: '40M',
    marketCap: '550B',
    peRatio: 75.0,
  },
  {
    id: '8',
    symbol: 'JPM',
    name: 'JPMorgan Chase',
    price: 160.0,
    change: 0.5,
    changePercent: 0.31,
    volume: '10M',
    marketCap: '480B',
    peRatio: 11.5,
  },
  {
    id: '9',
    symbol: 'V',
    name: 'Visa Inc.',
    price: 230.0,
    change: 1.2,
    changePercent: 0.52,
    volume: '8M',
    marketCap: '450B',
    peRatio: 35.0,
  },
  {
    id: '10',
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    price: 170.0,
    change: 0.8,
    changePercent: 0.47,
    volume: '6M',
    marketCap: '440B',
    peRatio: 24.5,
  },
  {
    id: '11',
    symbol: 'WMT',
    name: 'Walmart Inc.',
    price: 140.0,
    change: -0.5,
    changePercent: -0.36,
    volume: '9M',
    marketCap: '390B',
    peRatio: 40.0,
  },
  {
    id: '12',
    symbol: 'PG',
    name: 'Procter & Gamble',
    price: 145.0,
    change: 0.2,
    changePercent: 0.14,
    volume: '7M',
    marketCap: '350B',
    peRatio: 26.0,
  },
  {
    id: '13',
    symbol: 'MA',
    name: 'Mastercard Inc.',
    price: 350.0,
    change: 2.5,
    changePercent: 0.72,
    volume: '4M',
    marketCap: '340B',
    peRatio: 45.0,
  },
  {
    id: '14',
    symbol: 'UNH',
    name: 'UnitedHealth Group',
    price: 480.0,
    change: 5.0,
    changePercent: 1.05,
    volume: '3M',
    marketCap: '450B',
    peRatio: 22.0,
  },
  {
    id: '15',
    symbol: 'HD',
    name: 'Home Depot',
    price: 320.0,
    change: -2.0,
    changePercent: -0.62,
    volume: '5M',
    marketCap: '330B',
    peRatio: 20.0,
  },
  {
    id: '16',
    symbol: 'BAC',
    name: 'Bank of America',
    price: 45.0,
    change: 0.1,
    changePercent: 0.22,
    volume: '45M',
    marketCap: '380B',
    peRatio: 12.0,
  },
  {
    id: '17',
    symbol: 'DIS',
    name: 'Walt Disney Co.',
    price: 155.0,
    change: -1.0,
    changePercent: -0.64,
    volume: '12M',
    marketCap: '280B',
    peRatio: 30.0,
  },
  {
    id: '18',
    symbol: 'ADBE',
    name: 'Adobe Inc.',
    price: 550.0,
    change: 6.0,
    changePercent: 1.1,
    volume: '2M',
    marketCap: '260B',
    peRatio: 45.0,
  },
  {
    id: '19',
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    price: 600.0,
    change: 8.0,
    changePercent: 1.35,
    volume: '4M',
    marketCap: '270B',
    peRatio: 55.0,
  },
  {
    id: '20',
    symbol: 'CRM',
    name: 'Salesforce.com',
    price: 250.0,
    change: 3.5,
    changePercent: 1.42,
    volume: '6M',
    marketCap: '240B',
    peRatio: 48.0,
  },
]

export const COLUMNS: TTableColumn<Stock>[] = [
  { id: 'symbol', name: 'Symbol', renderer: (s) => s.symbol },
  { id: 'name', name: 'Name', renderer: (s) => s.name },
  { id: 'price', name: 'Price', renderer: (s) => `$${s.price.toFixed(2)}` },
  {
    id: 'change',
    name: 'Change',
    renderer: (s) =>
      createElement(
        'span',
        { style: { color: s.change >= 0 ? 'green' : 'red' } },
        `${s.change > 0 ? '+' : ''}${s.change.toFixed(2)}`,
      ),
  },
  {
    id: 'changePercent',
    name: '% Change',
    renderer: (s) =>
      createElement(
        'span',
        { style: { color: s.changePercent >= 0 ? 'green' : 'red' } },
        `${s.changePercent.toFixed(2)}%`,
      ),
  },
  { id: 'volume', name: 'Volume', renderer: (s) => s.volume.toString() },
  {
    id: 'marketCap',
    name: 'Market Cap',
    renderer: (s) => s.marketCap.toString(),
  },
  { id: 'peRatio', name: 'P/E Ratio', renderer: (s) => s.peRatio.toString() },
]

const PAGE_SIZE = 5
const FETCH_DELAY_MS = 500

export type TPaginatedAPIResponse<T> = {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export async function fetchStocks(
  page = 0,
  pageSize = PAGE_SIZE,
): Promise<TPaginatedAPIResponse<Stock>> {
  if (!Number.isSafeInteger(page) || page < 0) {
    throw new RangeError('page must be a non-negative integer')
  }

  if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
    throw new RangeError('pageSize must be a positive integer')
  }

  await new Promise<void>((resolve) => setTimeout(resolve, FETCH_DELAY_MS))

  const total = MOCK_DATA.length
  const start = page * pageSize
  const data = MOCK_DATA.slice(start, start + pageSize).map((stock) => {
    const changePercent = Math.random() * 10 - 5
    const change = (stock.price * changePercent) / 100

    return {
      ...stock,
      price: Number((stock.price + change).toFixed(2)),
      change: Number(change.toFixed(2)),
      changePercent: Number(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 100 + 1) + 'M',
    }
  })

  return {
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  }
}

export const datasource: TTableDataSource<Stock> = {
  pageSize: PAGE_SIZE,
  pages: Math.ceil(MOCK_DATA.length / PAGE_SIZE),
  next: async (page, pageSize) => (await fetchStocks(page, pageSize)).data,
}
