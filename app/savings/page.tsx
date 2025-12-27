import { AssetDashboard } from "@/components/dashboard/AssetDashboard";
import { ASSET_CLASSES } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Savings - Personal Finance Risk Dashboard",
    description: "Analyze savings account returns and risks.",
};

export default function SavingsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">High Yield Savings</h1>
                <p className="text-lg text-muted-foreground">{ASSET_CLASSES.savings.description}</p>
            </div>
            <AssetDashboard asset={ASSET_CLASSES.savings} />
        </div>
    );
}
