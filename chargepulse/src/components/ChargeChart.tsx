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
      grid: { left: 16, right: 12, top: 12, bottom: 28 },
      tooltip: { trigger: "axis", confine: true },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: data.map(d => d.date),
        axisLine: { lineStyle: { color: "#223046" } },
        axisLabel: { color: "#A9B4C2", fontSize: 11 },
        axisTick: { show: false }
      },
      yAxis: {
        type: "value",
        axisLine: { show: false },
        splitLine: { lineStyle: { color: "#1E293B" } },
        axisLabel: { color: "#A9B4C2", fontSize: 11 }
      },
      series: [{
        type: "line",
        smooth: true,
        data: data.map(d => d.amount),
        lineStyle: { width: 2, color: "#007BFF" },
        symbol: "circle",
        symbolSize: 5,
        itemStyle: { color: "#007BFF" },
        areaStyle: {
          opacity: 0.18,
          color: new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"#007BFF"},{offset:1,color:"rgba(0,0,0,0)"}])
        }
      }]
    };

    chart.setOption(option);
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(ref.current);
    return () => { ro.disconnect(); chart.dispose(); };
  }, [data]);

  return <div ref={ref} className="h-64 sm:h-72 w-full" />;
}
