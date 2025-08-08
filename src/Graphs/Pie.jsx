import * as React from "react";
// import { PieChart } from '@mui/x-charts/PieChart';
import { PieChart } from "@mui/x-charts/PieChart";
import { BarChart } from "@mui/x-charts";

export default function BasicPie() {
    const data = [
  { label: 'Group A', value: 400, color: '#0088FE' },
  { label: 'Group B', value: 300, color: '#00C49F' },
  { label: 'Group C', value: 300, color: '#FFBB28' },
  { label: 'Group D', value: 200, color: '#FF8042' },
];

const settings = {
  margin: { right: 5 },
  width: 200,
  height: 200,
  hideLegend: true,
};

  return (
    <>
      {/* <PieChart
        series={[
          {
            data: [
              { id: 0, value: 10, label: "series A" },
              { id: 1, value: 15, label: "series B" },
              { id: 2, value: 20, label: "series C" },
              { id: 3, value: 30, label: "series D" },
            ],
          },
        ]}
        width={200}
        height={200}
      /> */}

    <PieChart
    series={[
        {
            data:[
                {id:0,value:10,label:"series A"},
                {id:0,value:10,label:"series B"},
                {id:0,value:10,label:"series A"},
                {id:0,value:10,label:"series B"},
                {id:0,value:10,label:"series A"},
                {id:0,value:10,label:"series B"},

            ]
        }
    ]}   width={200}
        height={200}></PieChart>



      







{/* 
      <BarChart
        xAxis={[
          {
            id: "barCategories",
            data: ["bar A", "bar B", "bar C"],
          },
        ]}
        series={[
          {
            data: [2, 5, 3],
          },
        ]}
        height={300}
      /> */}
 {/* <PieChart
      series={[{ innerRadius: 50, outerRadius: 100, data, arcLabel: 'value' }]}
      {...settings}
    /> */}
    </>
  );
}
