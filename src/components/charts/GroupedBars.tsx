"use client";

import { Bar, BarChart, LabelList, Tooltip, XAxis, YAxis } from "recharts";

export type Series = { key: string; name: string; color: string };

type Props = {
  title: string;
  /** One entry per group: its `name`, then a number under each series key. */
  data: ({ name: string } & Record<string, string | number>)[];
  series: Series[];
  unit?: string;
};

/** Horizontal bars compared within each group. Screen readers get the table; the drawing is for sight. */
export function GroupedBars({ title, data, series, unit = "" }: Props) {
  const format = (value: unknown) => `${value}${unit}`;
  return (
    <div className="dg dg-chart">
      <p className="dg-over">{title}</p>
      <div aria-hidden="true">
        <BarChart
          responsive
          layout="vertical"
          data={data}
          barGap={2}
          barCategoryGap="22%"
          margin={{ top: 0, right: 44, bottom: 0, left: 0 }}
          accessibilityLayer={false}
          style={{ width: "100%", height: data.length * (series.length * 14 + 22) }}
        >
          <XAxis type="number" hide domain={[0, "dataMax"]} />
          <YAxis type="category" dataKey="name" width={84} axisLine={false} tickLine={false} tick={{ fill: "var(--ink)", fontSize: 14 }} />
          <Tooltip
            formatter={format}
            cursor={{ fill: "#ffffff0a", stroke: "none" }}
            contentStyle={{ background: "#0d1120", border: "1px solid var(--line)", borderRadius: 8 }}
            labelStyle={{ color: "var(--ink)" }}
            itemStyle={{ color: "var(--soft)" }}
          />
          {series.map((s) => (
            <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} radius={[0, 4, 4, 0]}>
              <LabelList dataKey={s.key} position="right" formatter={format} fill="var(--ink)" fontSize={12.5} fontFamily="var(--mono)" />
            </Bar>
          ))}
        </BarChart>
      </div>
      <ul className="dg-legend" aria-hidden="true">
        {series.map((s) => (
          <li key={s.key} style={{ "--c": s.color } as React.CSSProperties}>
            {s.name}
          </li>
        ))}
      </ul>
      <table className="dg-table">
        <caption>{title}</caption>
        <thead>
          <tr>
            <td />
            {series.map((s) => (
              <th key={s.key} scope="col">
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              {series.map((s) => (
                <td key={s.key}>{format(row[s.key])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
