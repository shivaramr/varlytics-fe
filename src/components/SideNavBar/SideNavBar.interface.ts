import type { AppRoute } from "@routes/routesConfig";

export interface GroupedRoutes {
  groups: Record<string, AppRoute[]>;
  ungrouped: AppRoute[];
}
