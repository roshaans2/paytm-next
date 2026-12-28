"use client"
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { TextInput } from "@repo/ui/text-input";
import { useState } from "react";
import { p2pTransfer } from "../app/lib/actions/p2pTransfer";
import { Toast } from "./Toast";

export function SendCard() {
    const [number, setNumber] = useState("");
    const [amount, setAmount] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [toast, setToast] = useState<{
        toast:boolean;
        status?: 'success' | 'failure',
        message?: string
    }>({
        toast: false
    })
    const isDisabled = number === "" || amount == ""

    return <div className="w-full">
        <Toast toast={toast} setToast={setToast} />
        <Card title="Send">
            <div className="min-w-72 pt-2">
                <TextInput value={number} placeholder={"Number"} label="Number" onChange={(value) => {
                    setNumber(value)
                }} />
                <TextInput value={amount} placeholder={"Amount"} label="Amount" onChange={(value) => {
                    setAmount(value)
                }} />
                <div className="pt-4 flex justify-center">
                    <Button loadingMessage="Sending Payment..." disabled={isDisabled} isLoading={isLoading} onClick={async () => {
                        setIsLoading(true);
                        try {
                            const result = await p2pTransfer(number, Number(amount) * 100);
                            if (result?.message) {
                                setToast({ toast: true, status: "failure", message: result.message });
                                return;
                            }
                            setToast({ toast: true, status: "success", message: "Payment sent successfully" });
                            setNumber("");
                            setAmount("");
                        }
                        catch(e){
                            setToast({
                                toast: true,
                                status: "failure",
                                message: "Transfer failed. Please try again.",
                            })
                        } 
                        finally {
                            setIsLoading(false);
                        }
                    }}>Send</Button>
                </div>
            </div>
        </Card>
    </div>
}