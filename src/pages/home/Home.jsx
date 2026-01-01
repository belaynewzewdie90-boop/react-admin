import FeaturedInfo from "../../components/featuredInfo/FeaturedInfo";
import Chart from "../../components/chart/Chart";
import WidgetSm from "../../components/widgetSm/WidgetSm";
import WidgetLg from "../../components/widgetLg/WidgetLg";
import "./home.css";

const userAnalyticsData = [
  { name: "Jan", Revenue: 4000 },
  { name: "Feb", Revenue: 3000 },
  { name: "Mar", Revenue: 5000 },
  { name: "Apr", Revenue: 4780 },
  { name: "May", Revenue: 5890 },
  { name: "Jun", Revenue: 6390 },
  { name: "Jul", Revenue: 7490 },
  { name: "Aug", Revenue: 6890 },
  { name: "Sep", Revenue: 8490 },
  { name: "Oct", Revenue: 7890 },
  { name: "Nov", Revenue: 9490 },
  { name: "Dec", Revenue: 8890 },
];

export default function Home() {
  return (
    <div className="home">
      <FeaturedInfo />
      <Chart
        title="Revenue Analytics"
        data={userAnalyticsData}
        dataKey="Revenue"
        grid
      />
      <div className="homeWidgets">
        <WidgetSm />
        <WidgetLg />
      </div>
    </div>
  );
}
