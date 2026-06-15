import { useState } from "react";
import { TabHeader } from "@/components/layout/TabHeader";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { ScreenContent } from "@/components/layout/ScreenContent";
import { OperatorFinancialInsights } from "@/components/wallet/operator/OperatorFinancialInsights";
import { OperatorFuelBudgetCard } from "@/components/wallet/operator/OperatorFuelBudgetCard";
import { OperatorJuanPointsCard } from "@/components/wallet/operator/OperatorJuanPointsCard";
import { OperatorTreasuryCard } from "@/components/wallet/operator/OperatorTreasuryCard";
import { OperatorUnitTable } from "@/components/wallet/operator/OperatorUnitTable";
import walletData from "@/data/wallet-operator.json";

export default function OperatorWalletScreen() {
  const [period, setPeriod] = useState<"WEEKLY" | "MONTHLY">("WEEKLY");
  const chartKey = period === "WEEKLY" ? "Weekly" : "Monthly";
  const chart = walletData.chartData[chartKey];

  return (
    <ScreenContainer>
      <TabHeader />
      <ScreenContent className="pt-3 pb-8 w-full">
        <OperatorTreasuryCard
          treasury={walletData.treasury}
          growth={walletData.growth}
          fiscalPeriod={walletData.fiscalPeriod}
        />
        <OperatorUnitTable units={walletData.units} />
        <OperatorFinancialInsights
          period={period}
          periods={walletData.chartPeriods}
          chart={chart}
          onPeriodChange={setPeriod}
        />
        <OperatorJuanPointsCard
          id={walletData.juanPointsId}
          points={walletData.juanPointsVault}
          estimatedValue={walletData.juanPointsValue}
        />
        <OperatorFuelBudgetCard
          dailyCap={walletData.fuelBudgetDaily}
          min={walletData.fuelBudgetMin}
          max={walletData.fuelBudgetMax}
        />
      </ScreenContent>
    </ScreenContainer>
  );
}
