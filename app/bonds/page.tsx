import { AssetDashboard } from "@/components/dashboard/AssetDashboard";
import { ASSET_CLASSES } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Bonds - Personal Finance Risk Dashboard",
    description: "Analyze government bonds returns and risks.",
};

export default function BondsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Government Bonds</h1>
                <p className="text-lg text-muted-foreground">{ASSET_CLASSES.bonds.description}</p>
            </div>
            <AssetDashboard asset={ASSET_CLASSES.bonds} />
        </div>
    );
}
