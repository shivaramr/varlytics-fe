import { SparkLineChart } from "@mui/x-charts"

const BarSparkLineChart = () => {
  return (
            <SparkLineChart
          plotType="bar"
          data={[1, 4, 2, 5, 7, 2, 4, 6]}
          height={100}
        />
  )
}

export default BarSparkLineChart