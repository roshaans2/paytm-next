"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@repo/ui/card"
import { RefreshButton } from "./RefreshButton"

type Transaction = {
    userId: number
    time: Date
    amount: number
    status: string
    provider: string
    token: string
}

const statusStyles: Record<string, string> = {
    Success: "bg-green-100 text-green-700",
    Processing: "bg-yellow-100 text-yellow-700",
    Failure: "bg-red-100 text-red-700"
}

async function simulateSuccess(token: string, userId: number, amount: number) {
    const res = await fetch("http://localhost:3003/hdfcWebhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_identifier: userId, amount, token })
    })
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
}

export const OnRampTransactions = ({ transactions }: { transactions: Transaction[] }) => {
    const router = useRouter()
    const [pending, setPending] = useState<string | null>(null)

    const handleClick = async (t: Transaction) => {
        setPending(t.token)
        try {
            await simulateSuccess(t.token, t.userId, t.amount)
            router.refresh()
        } catch (e) {
            console.error(e)
            alert("Could not simulate payment")
        } finally {
            setPending(null)
        }
    }

    return <Card title="Recent Transactions">
        <div className="flex justify-end pt-2">
            <RefreshButton />
        </div>
        {!transactions.length ? (
            <div className="py-8 text-center text-slate-500">No recent transactions</div>
        ) : (
            <div className="divide-y divide-slate-200">
                {transactions.map(t => (
                    <div key={t.token} className="flex items-center justify-between gap-4 py-3">
                        <div>
                            <div className="text-sm font-medium">Added via {t.provider}</div>
                            <div className="text-xs text-slate-500">{t.time.toDateString()}</div>
                            <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs ${statusStyles[t.status] ?? "bg-slate-100 text-slate-700"}`}>
                                {t.status}
                            </span>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <div className={`font-semibold ${t.status === "Success" ? "text-green-600" : "text-slate-600"}`}>
                                {t.status === "Success" && "+ "}
                                ₹{(t.amount / 100).toLocaleString("en-IN")}
                            </div>
                            {t.status === "Processing" && (
                                <button
                                    type="button"
                                    disabled={pending !== null}
                                    onClick={() => handleClick(t)}
                                    className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-white hover:bg-slate-900 disabled:opacity-50"
                                >
                                    {pending === t.token ? "Processing..." : "Simulate Success"}
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        )}
    </Card>
}