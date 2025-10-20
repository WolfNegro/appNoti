"use client";
import { useEffect, useRef } from "react";
import * as echarts from "echarts";

type Point = { date: string; amount: number };

export default function ChargeChart({
  data = [
    { date: "2025-10-01", amount: 22.5 },
    { date: "2025-10-05", amount: 48.9 },
    { date: "2025-10-12", amount: 31.2 },
    { date: "2025-10-18", amount: 45.8 },
  ],
}: { data?: Point[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const chart = echarts.init(ref.current, undefined, { renderer: "canvas" });

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent",
      grid: { left: 40, right: 20, top: 20, bottom: 40 },
      tooltip: { trigger: "axis" },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: data.map(d => d.date),
        axisLine: { lineStyle: { color: "#475569" } },
        axisLabel: { color: "#DDE3F0" },
      },
      yAxis: {
        type: "value",
        axisLine: { show: false },
        splitLine: { lineStyle: { color: "#1E293B" } },
        axisLabel: { color: "#DDE3F0" },
      },
      series: [
        {
          type: "line",
          smooth: true,
          data: data.map(d => d.amount),
          areaStyle: { opacity: 0.15 },
          lineStyle: { width: 2 },
          symbol: "circle",
          symbolSize: 6,
          itemStyle: { color: "#007BFF" }
        }
      ]
    };

    chart.setOption(option);
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(ref.current);

    return () => { ro.disconnect(); chart.dispose(); };
  }, [ref, data]);

  return <div ref={ref} className="h-72 w-full" />;
}
