import { useMemo, useState } from "react";
import { Text, View, type LayoutChangeEvent } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { colors } from "@/constants/theme";

type OperatorLineChartProps = {
  labels: string[];
  revenue: number[];
  fuel: number[];
  highlightIndex?: number;
  highlightDay?: string;
};

const CHART_HEIGHT = 120;
const PADDING_Y = 14;
const REVENUE_COLOR = colors.primary;
const FUEL_COLOR = colors.brandOrange;

type Point = { x: number; y: number };

function buildLinePath(points: Point[]) {
  if (points.length === 0) return "";
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
}

export function OperatorLineChart({
  labels,
  revenue,
  fuel,
  highlightIndex = 3,
  highlightDay = "THURSDAY",
}: OperatorLineChartProps) {
  const [chartWidth, setChartWidth] = useState(0);
  const maxVal = Math.max(...revenue, ...fuel, 1);

  const onLayout = (e: LayoutChangeEvent) => {
    const width = Math.round(e.nativeEvent.layout.width);
    if (width > 0 && width !== chartWidth) setChartWidth(width);
  };

  const { revenuePoints, fuelPoints, revenuePath, fuelPath } = useMemo(() => {
    if (!chartWidth || labels.length === 0) {
      return { revenuePoints: [], fuelPoints: [], revenuePath: "", fuelPath: "" };
    }

    const plotHeight = CHART_HEIGHT - PADDING_Y * 2;
    const step = chartWidth / labels.length;

    const toPoints = (values: number[]): Point[] =>
      values.map((value, index) => ({
        x: step * index + step / 2,
        y: PADDING_Y + plotHeight - (value / maxVal) * plotHeight,
      }));

    const rev = toPoints(revenue);
    const fl = toPoints(fuel);

    return {
      revenuePoints: rev,
      fuelPoints: fl,
      revenuePath: buildLinePath(rev),
      fuelPath: buildLinePath(fl),
    };
  }, [chartWidth, labels.length, revenue, fuel, maxVal]);

  const tooltipLeft =
    chartWidth && highlightIndex >= 0
      ? (chartWidth / labels.length) * highlightIndex + chartWidth / labels.length / 2 - 64
      : 0;

  return (
    <View className="w-full" onLayout={onLayout}>
      <View className="relative w-full" style={{ height: CHART_HEIGHT + 8 }}>
        {highlightIndex >= 0 && highlightIndex < labels.length ? (
          <View
            className="absolute z-10 bg-[#2a2d32] border border-white/10 rounded-xl px-3 py-2.5"
            style={{ left: Math.max(0, tooltipLeft), top: 0, width: 128 }}
          >
            <Text className="text-white text-[10px] font-black tracking-wider mb-2">{highlightDay}</Text>
            <Text className="text-[9px] font-semibold leading-4">
              <Text className="text-white">NET REVENUE </Text>
              <Text style={{ color: REVENUE_COLOR }} className="font-bold">
                ₱{revenue[highlightIndex].toLocaleString()}
              </Text>
            </Text>
            <Text className="text-[9px] font-semibold leading-4 mt-0.5">
              <Text className="text-white">FUEL SPEND </Text>
              <Text style={{ color: FUEL_COLOR }} className="font-bold">
                ₱{fuel[highlightIndex].toLocaleString()}
              </Text>
            </Text>
          </View>
        ) : null}

        {chartWidth > 0 ? (
          <Svg
            width={chartWidth}
            height={CHART_HEIGHT}
            viewBox={`0 0 ${chartWidth} ${CHART_HEIGHT}`}
            style={{ marginTop: 8 }}
          >
            {[0.25, 0.5, 0.75].map((ratio) => {
              const y = PADDING_Y + (CHART_HEIGHT - PADDING_Y * 2) * ratio;
              return (
                <Line
                  key={ratio}
                  x1={0}
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                />
              );
            })}

            {revenuePath ? (
              <Path
                d={revenuePath}
                fill="none"
                stroke={REVENUE_COLOR}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ) : null}

            {fuelPath ? (
              <Path
                d={fuelPath}
                fill="none"
                stroke={FUEL_COLOR}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ) : null}

            {revenuePoints.map((point, index) => (
              <Circle
                key={`rev-${index}`}
                cx={point.x}
                cy={point.y}
                r={5}
                fill={REVENUE_COLOR}
                stroke="#1e2024"
                strokeWidth={2}
              />
            ))}

            {fuelPoints.map((point, index) => (
              <Circle
                key={`fuel-${index}`}
                cx={point.x}
                cy={point.y}
                r={5}
                fill={FUEL_COLOR}
                stroke="#1e2024"
                strokeWidth={2}
              />
            ))}
          </Svg>
        ) : (
          <View style={{ height: CHART_HEIGHT, marginTop: 8 }} />
        )}
      </View>

      <View className="flex-row w-full mt-1">
        {labels.map((label, index) => {
          const highlighted = index === highlightIndex;
          return (
            <View key={`${label}-${index}`} className="flex-1 items-center">
              <Text
                className="text-[9px] font-bold"
                style={{ color: highlighted ? REVENUE_COLOR : colors.onSurfaceVariant }}
              >
                {label}
              </Text>
            </View>
          );
        })}
      </View>

      <View className="flex-row gap-5 mt-3">
        <View className="flex-row items-center gap-1.5">
          <View className="w-2 h-2 rounded-full" style={{ backgroundColor: REVENUE_COLOR }} />
          <Text className="text-on-surface-variant text-[11px]">Net Revenue</Text>
        </View>
        <View className="flex-row items-center gap-1.5">
          <View className="w-2 h-2 rounded-full" style={{ backgroundColor: FUEL_COLOR }} />
          <Text className="text-on-surface-variant text-[11px]">Fuel Spend</Text>
        </View>
      </View>
    </View>
  );
}
