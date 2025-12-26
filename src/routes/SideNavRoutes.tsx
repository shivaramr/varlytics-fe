import { type ComponentType } from "react";
import HomeIcon from "@mui/icons-material/Home";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
// import AssessmentIcon from "@mui/icons-material/Assessment";
import InsightsIcon from "@mui/icons-material/Insights";
import SchoolIcon from "@mui/icons-material/School";
import MicrowaveIcon from "@mui/icons-material/Microwave";
import BallotIcon from "@mui/icons-material/Ballot";
import DatasetLinkedIcon from "@mui/icons-material/DatasetLinked";
import PivotTableChartIcon from "@mui/icons-material/PivotTableChart";
import TaskIcon from "@mui/icons-material/Task";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import DomainVerificationIcon from "@mui/icons-material/DomainVerification";
import CalculateIcon from "@mui/icons-material/Calculate";
import AnalyticsIcon from '@mui/icons-material/Analytics';
import MultilineChartIcon from '@mui/icons-material/MultilineChart';

// Define the shape of a route
export type sideNavRoute = {
  path?: string;
  label: string;
  icon?: ComponentType;
  isPrivate: boolean;
  subItems?: sideNavRoute[];
};

export const sideNavRoutes: sideNavRoute[] = [
  {
    path: "/home",
    label: "Home",
    icon: HomeIcon,
    isPrivate: true,
  },
  {
    label: "Stocks",
    icon: InsightsIcon,
    isPrivate: true,
    subItems: [
      {
        path: "/stock-fundamentals",
        label: "Fundamentals",
        icon: DatasetLinkedIcon,
        isPrivate: true,
      },
      {
        path: "/macd",
        label: "MACD",
        icon: MultilineChartIcon,
        isPrivate: true,
      },
      {
        path: "/all-simulations",
        label: "All Simulations",
        icon: BallotIcon,
        isPrivate: true,
      },
      {
        path: "/stock-simulator",
        label: "Specific Simulation",
        icon: MicrowaveIcon,
        isPrivate: true,
      },
    ],
  },
  {
    label: "PMS",
    icon: PivotTableChartIcon,
    isPrivate: true,
    subItems: [
      {
        path: "/pms-var",
        label: "VaR Calculator",
        icon: CalculateIcon,
        isPrivate: true,
      },
      {
        path: "/pms-analyzer",
        label: "Analyzer",
        icon: AnalyticsIcon,
        isPrivate: true,
      },
    ],
  },
  {
    label: "Varlytics",
    isPrivate: true,
    icon: DomainVerificationIcon,
    subItems: [
      {
        path: "/varlytics-1",
        label: "Varlytics 1",
        icon: TaskIcon,
        isPrivate: true,
      },
      {
        path: "/varlytics-2",
        label: "Varlytics 2",
        icon: AssignmentTurnedInIcon,
        isPrivate: true,
      },
    ],
  },
  {
    label: "Prophet",
    isPrivate: true,
    icon: SchoolIcon,
    subItems: [
      {
        path: "/prophet",
        label: "Overview",
        icon: AutoFixHighIcon,
        isPrivate: true,
      },
      {
        path: "/prophet-trend",
        label: "Trend Analysis",
        icon: SettingsSuggestIcon,
        isPrivate: true,
      },
    ],
  },
];
