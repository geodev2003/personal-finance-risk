import { AssetDashboard } from "@/components/dashboard/AssetDashboard";
import { ASSET_CLASSES } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Crypto - Personal Finance Risk Dashboard",
    description: "Analyze cryptocurrency returns and risks.",
};

export default function CryptoPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Cryptocurrency</h1>
                <p className="text-lg text-muted-foreground">{ASSET_CLASSES.crypto.description}</p>
            </div>
            <AssetDashboard asset={ASSET_CLASSES.crypto} />
        </div>
    );
}
