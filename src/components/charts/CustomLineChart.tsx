

import React from 'react'
import { Line, LineChart, CartesianGrid, XAxis } from "recharts"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { BlacklistByMonth } from '@/models/dashboard_models/voisekDashboardModel';

interface ChartDataItem {
    [key: string]: string | number ; // Allow flexible keys for data
}
interface CustomLineChartProps {
    data: BlacklistByMonth[] ;
    config: ChartConfig;
    title?: string;
    description?: string;
    dataKeys: { primary: string; secondary?: string }; // Keys for the lines
}




const CustomLineChart = ({
    data,
    config,
    title = "Line Chart", // Default title
    description = "", // Default description
    dataKeys,
}: CustomLineChartProps) => {

    
    if (!data || data.length === 0) {
        // You can return a message, a placeholder, or null here
        return (
          <Card className="bg-white dark:bg-gray-800"> {/* Maintain card styling */}
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">No chart data available.</p>
            </CardContent>
          </Card>
        );
      }

      const xAxisDataKey = Object.keys(data[0])[0];
    return (
        <Card className='bg-white dark:bg-gray-800'>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>
                <ChartContainer config={config} className='w-full h-[131px]' >
                    <LineChart
                        accessibilityLayer
                        data={data}
                        margin={{
                            left: 12,
                            right: 12,
                            top:5
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey={xAxisDataKey} // Assuming the first key is for X-axis (e.g., 'month')
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => String(value).slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Line
                            dataKey={dataKeys.primary}
                            type="monotone"
                            stroke={`var(--color-${dataKeys.primary})`} // Use dynamic color
                            strokeWidth={2}
                            dot={true}
                            activeDot={{ r: 6 }}
                        />
                        {dataKeys.secondary && (
                            <Line
                                dataKey={dataKeys.secondary}
                                type="monotone"
                                stroke={`var(--color-${dataKeys.secondary})`} // Use dynamic color
                                strokeWidth={2}
                                dot={true}
                                activeDot={{ r: 6 }}
                            />
                        )}
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

export default CustomLineChart