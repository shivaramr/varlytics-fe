import { lazy, type ReactNode } from "react";

// Lazy-loaded pages (optional)
const Home = lazy(() => import("@/pages/home"));
const Login = lazy(() => import("@/pages/login"));
const StockSimulator = lazy(() => import("@/pages/stock-simulation"));
const ProphetOverview = lazy(() => import("@/pages/prophet-overview"));
const ProphetTrend = lazy(() => import("@/pages/prophet-trend"));
const AllSimulations = lazy(() => import("@/pages/all-simulations"));
const StockFundamentals = lazy(() => import("@/pages/stock-fundamentals"));
const MACDScreen = lazy(() => import("@/pages/macd"));
const PMSVaR = lazy(() => import("@/pages/pms-var"));
const PMSAnalyzer = lazy(() => import("@/pages/pms-analyzer"));
const Varlytics1 = lazy(() => import("@/pages/varlytics-1"));
const Varlytics2 = lazy(() => import("@/pages/varlytics-2"));

// Define the shape of a route
export type AppRoute = {
  path: string;
  element: ReactNode;
  isPrivate: boolean;
};

export const appRoutes: AppRoute[] = [
  {
    path: "/home",
    element: <Home />,
    isPrivate: true,
  },
  {
    path: "/stock-fundamentals",
    element: <StockFundamentals />,
    isPrivate: true,
  },
    {
    path: "/macd",
    element: <MACDScreen />,
    isPrivate: true,
  },
  {
    path: "/stock-simulator",
    element: <StockSimulator />,
    isPrivate: true,
  },
  {
    path: "/all-simulations",
    element: <AllSimulations />,
    isPrivate: true,
  },
  {
    path: "/prophet",
    element: <ProphetOverview />,
    isPrivate: true,
  },
  {
    path: "/prophet-trend",
    element: <ProphetTrend />,
    isPrivate: true,
  },
  {
    path: "/pms-var",
    element: <PMSVaR />,
    isPrivate: true,
  },
  {
    path: "/pms-analyzer",
    element: <PMSAnalyzer />,
    isPrivate: true,
  },
  {
    path: "/varlytics-1",
    element: <Varlytics1 />,
    isPrivate: true,
  },
  {
    path: "/varlytics-2",
    element: <Varlytics2 />,
    isPrivate: true,
  },
  {
    path: "/login",
    element: <Login />,
    isPrivate: false,
  },
];
