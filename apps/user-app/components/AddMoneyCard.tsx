"use client"
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Center } from "@repo/ui/center";
import { Select } from "@repo/ui/select";
import { useState } from "react";
import { TextInput } from "@repo/ui/text-input";
import createOnRampTxn from "../app/lib/actions/createOnRampTxn";
import { Toast } from "./Toast";

const SUPPORTED_BANKS = [{
    name: "HDFC Bank",
    redirectUrl: "https://netbanking.hdfcbank.com"
}, {
    name: "Axis Bank",
    redirectUrl: "https://www.axisbank.com/"
}];



export const AddMoney = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [amount, setAmount] = useState("");
    const [provider, setProvider] = useState(SUPPORTED_BANKS[0]?.name ?? '');
    const [toast, setToast] = useState<{
        toast: boolean;
        status?: 'success' | 'failure',
        message?: string
    }>({
        toast: false
    })
    return <Card title="Add Money">
        <Toast toast={toast} setToast={setToast} />
        <div className="w-full">
            <TextInput value={amount} label={"Amount"} placeholder={"Amount"} onChange={(value) => {
                setAmount(value);
            }} />
            <div className="py-4 text-left">
                Bank
            </div>
            <Select onSelect={(value) => {
                setProvider(value);
            }} options={SUPPORTED_BANKS.map(x => ({
                key: x.name,
                value: x.name
            }))} />
            <div className="flex justify-center pt-4">
                <Button loadingMessage="Adding Money..." disabled={amount === ""} isLoading={isLoading} onClick={async () => {
                    setIsLoading(true);
                    try {
                        const result = await createOnRampTxn(Number(amount) * 100, provider);
                        console.log(result);
                        if (result?.message) {
                            console.log("checl")
                            setToast({ toast: true, status: "failure", message: result.message });
                            return;
                        }
                        console.log('check');
                        setToast({ toast: true, status: "success", message: "Your request to add money is being processed. Your balance will update once the payment is confirmed." });
                        setAmount("");
                    }
                    catch (e) {
                        console.log('catch')
                        setToast({
                            toast: true,
                            status: "failure",
                            message: "Transfer failed. Please try again.",
                        })
                    }
                    finally {
                        console.log('test');
                        setIsLoading(false);
                    }

                }}>
                    Add Money
                </Button>
            </div>
        </div>
    </Card>
}