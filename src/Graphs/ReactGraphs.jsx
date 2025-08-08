import React from 'react'
import {Chart as ChartJs} from 'chart.js'
import { Bar,Doughnut , Line } from 'react-chartjs-2'

export default function ReactGraphs() {
  return (
    <div className='App'>
        <div className='dataCard revenueCard'>
            card1
            <Bar 
            data={{
                labels:["A","B","C"],
                datasets:[
                    {
                        label:"Revenue",
                        data:[200,300,400]
                    }
                ]
            }}
            ></Bar>

        </div>

        <div className='dataCard revenueCard' >
            card2
            
        </div>

        <div className='dataCard revenueCard'> 
            card3
        </div>

      
    </div>
  )
}
