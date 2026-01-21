import DataTable from "@/components/DataTable"
import Image from "next/image"
import React from "react"
import Link from "next/link";
import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";
const columns: DataTableColumn<TrendingCoin>[] = [
  {
    header: 'Name',
    cellClassName: 'name-cell',
    cell: (coin) => {
      const item = coin.item;

      return (
        <Link href={`/coins/${item.id}`}>
          <Image src={item.large}
            alt={item.name}
            width={36}
            height={36}
          />
          <p>{item.name}</p>
        </Link>
      )
    }
  },
  {
    header: '24h Change',
    cellClassName: 'name-cell',
    cell: (coin) => {
      const item = coin.item;
      const isTredingUp = item.data.price_change_percentage_24h.usd > 0
      return (
        <div className={cn('price-change', isTredingUp ?
          'text-green-500' : 'text-red-500'
        )}>
          <p>
            {isTredingUp ? (
              <TrendingUp width={16} height={16} />
            ) : <TrendingDown width={16} height={16} />}
          </p>

        </div>
      )
    }
  },
  {
    header: 'Price',
    cellClassName: 'price-cell',
    cell: (coin) =>
      `$${coin.item.data.price.toLocaleString()}`
  }
]

const dummyTredingCoins: TrendingCoin[] = [
  {
    item: {
      id: 'bitcoin',
      name: "Bitcoin",
      symbol: 'BTC',
      market_cap_rank: 1,
      thumb: '/logo.svg',
      large: '/logo.svg',
      data: {
        price: 89113.00,
        price_change_percentage_24h: {
          usd: 2.5
        }
      }
    }
  },
  {
    item: {
      id: 'ethereum',
      name: "Ethereum",
      symbol: 'ETH',
      market_cap_rank: 2,
      thumb: '/logo.svg',
      large: '/logo.svg',
      data: {
        price: 2500,
        price_change_percentage_24h: {
          usd: -1.2
        }
      }
    }
  }
]

const Page = () => {
  return (
    <main className="main-container">
      <section className="home-grid">
        <div id="coin-overview">
          <div className="header pt-2">

            <Image
              src="https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
              alt="Bitcoin"
              width={56}
              height={56}
            />
            <div className="info">
              <p>BitCoin / BTC</p>
              <h1>$89,133.00</h1>
            </div>

          </div>

        </div>

        <p>Trending Coins</p>
        <div id="trending-coins">
          <DataTable
            data={dummyTredingCoins}
            columns={columns}
            rowKey={(coin) => coin.item.id}
            tableClassName="trending-coins-table"
          />

        </div>

      </section>

      <section className="w-full mt-7 space-y-4">
        <p>Categories</p>

      </section>

    </main>
  )
}

export default Page