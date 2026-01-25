import { fetcher } from "@/lib/coingecko.actions"
import Image from "next/image";
import Link from "next/link";
import DataTable from "../DataTable";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";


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
const TrendingCoin = async () => {
    const trendingCoins = await fetcher<{ coins: TrendingCoin[] }>(
        'search/trending', undefined, 300
    )

    return (
        <div id="trending-coins">
            <h4>Trending Coins</h4>
            <div id="trending-coins">
                <DataTable
                    data={trendingCoins.coins.slice(0,6) || []}
                    columns={columns}
                    rowKey={(coin) => coin.item.id}
                    tableClassName="trending-coins-table"
                    headerCellClassName="py-3!"
                    bodyCellClassName="py-2!"
                />

            </div>
        </div>
    )
}

export default TrendingCoin