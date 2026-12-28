import { Card } from "@repo/ui/card"
import getUsername from "../app/lib/actions/getUsername"
import { RefreshButton } from "./RefreshButton"

type P2PTransaction = {
    type: string
    id: number
    amount: number
    timestamp: Date
    fromUserId: number
    toUserId: number
}

export const P2PTransactions = async ({ transactions }: { transactions: P2PTransaction[] }) => {
    const otherId = (t: P2PTransaction) => t.type === "received" ? t.fromUserId : t.toUserId

    const ids = [...new Set(transactions.map(otherId))]
    const names = new Map(
        await Promise.all(ids.map(async id => [id, await getUsername(id)] as const))
    )

    return (
        <Card title="Recent Transactions">
            <div className="flex justify-end pt-2">
                <RefreshButton />
            </div>
            {!transactions.length ? (
                <div className="py-8 text-center text-slate-500">No recent transactions</div>
            ) : (
                <div className="divide-y divide-slate-200">
                    {transactions.map(t => {
                        const received = t.type === "received"
                        return (
                            <div key={t.id} className="flex items-center justify-between gap-4 py-3">
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-9 w-9 items-center justify-center rounded-full ${received ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                        {received ? "↓" : "↑"}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium">
                                            {received ? "Received from" : "Sent to"} {names.get(otherId(t)) ?? "Unknown"}
                                        </div>
                                        <div className="text-xs text-slate-500">{t.timestamp.toDateString()}</div>
                                    </div>
                                </div>
                                <div className={`font-semibold ${received ? "text-green-600" : "text-red-600"}`}>
                                    {received ? "+" : "-"} ₹{(t.amount / 100).toLocaleString("en-IN")}
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </Card>
    )
}