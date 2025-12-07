import type { ReactNode } from "react";
import SideNavBar from "@components/SideNavBar";
import TopNavBar from "@components/TopNavBar";
import { CommonProvider } from "@/contexts/common/commonProvider";
import styles from "./style.module.css";

const DashboardLayout = (props: { children: ReactNode }) => {
  const { children } = props;

  return (
    <CommonProvider>

      <div className={styles.main}>
        <SideNavBar />
        <div className={styles.content}>
          <TopNavBar />
          <div className={styles.contentArea}>{children}</div>
        </div>
      </div>
      
    </CommonProvider>
  );
};

export default DashboardLayout;
