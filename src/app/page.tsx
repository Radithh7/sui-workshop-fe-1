"use client";
import Balance from "@/components/Balance";
import Faucet from "@/components/transactions/Faucet";
import Escrow from "@/components/transactions/Escrow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletConnection } from "@/components/WalletConnection";
import { NFTGallery } from "@/components/NFTGallery";
import ListMyEscrow from "@/components/ListMyEscrow";


export default function page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-4xl font-bold">Workshop SUI - Frontend</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <span>Start Here!</span>
        <WalletConnection/>
        <Balance/>
        <Faucet/>
        <Escrow/>
        <ListMyEscrow/>
      </CardContent>
    </Card>
  )
};
