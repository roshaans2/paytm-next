import express from "express";
import cors from "cors";
import db from "@repo/db/client";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/hdfcWebhook", async(req, res) => {
    const paymentInformation = {
        token: req.body.token,
        userId: req.body.user_identifier,
        amount: req.body.amount
    };
    try {
        await db.$transaction([
            db.balance.update({
                where: {
                    userId: paymentInformation.userId
                },
                data: {
                    amount: {
                    increment: paymentInformation.amount
                }
            }
            }),
            db.onRampTransaction.update({
                where: {
                    token: paymentInformation.token
                },
                data: {
                    status: "Success"
                }
            })
        ])
        res.status(200).json({
        message: "captured"
    })
    }
    catch(err){
        console.error(err);
        res.status(411).json({
            message: "Error while processing webhook"
        })
    }
});

app.listen(3003);