import React from 'react'
import BasicPie from '../Graphs/Pie'
import Bar from '../Graphs/Bar'
import Donut from '../Graphs/Donut'
import ScatterClick from '../Graphs/Scatter'

export default function Graphs() {
  return (
    <div>
      <BasicPie></BasicPie>
      <Bar></Bar>
      <Donut></Donut>
      <ScatterClick></ScatterClick>
    </div>
  )
}
