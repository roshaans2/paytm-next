"use client"
import { useTransition } from "react"
import { useRouter } from "next/navigation"

export function RefreshButton() {
    const router = useRouter()
    const [isPending, startTransition] = useTransition()

    return (
        <button
            type="button"
            disabled={isPending}
            onClick={() => startTransition(() => router.refresh())}
            className="text-sm text-slate-600 hover:underline disabled:opacity-50"
        >
            {isPending ? "Refreshing..." : "↻ Refresh"}
        </button>
    )
}