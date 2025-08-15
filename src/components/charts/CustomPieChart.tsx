"use client";

import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DonutChartData {
    name?: string;
    value?: number;
    color?: string;
    
}

interface DonutChartWithTextProps {
    data: DonutChartData[];
    centerValue?: string;
    className?: string;
    centerTitle?: string;
}


const CustomPieChart: React.FC<DonutChartWithTextProps> = ({
    data,
    centerValue,
    centerTitle,
    className,
}) => {
    const totalValue = data.reduce((sum, entry) => sum + entry.value!, 0);
    return (

       
            
        <div className={className}> 
  
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
              startAngle={90}
              endAngle={450}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
  
        {/* Custom text overlay using absolute positioning */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="text-lg font-bold text-foreground">{centerValue}</p>
          <p className="text-[12px] text-muted-foreground ">{centerTitle}</p>
        </div>
  
        {/* Legend */}
        
      </div>
        
    )
}

export default CustomPieChart