import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { Alert, AlertTitle } from "@mui/material";
import { useCommon } from "@/hooks";
import { sideNavRoutes } from "@/routes/SideNavRoutes";
import styles from "./style.module.css";

const SideNavBar = () => {
  const { state, dispatch } = useCommon();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1290);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1290);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle click outside to close sidebar on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobile &&
        state.showSideNav &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        dispatch({ type: "TOGGLE_SIDENAV" });
      }
    };

    if (isMobile && state.showSideNav) {
      // Small delay to prevent immediate closing when opening
      setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside);
      }, 100);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobile, state.showSideNav, dispatch]);

  return (
    <>
      {/* Backdrop overlay for mobile */}
      {isMobile && state.showSideNav && (
        <div className={styles.backdrop} onClick={() => dispatch({ type: "TOGGLE_SIDENAV" })} />
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`${styles.mainSidebar} ${state.showSideNav ? styles.open : styles.closed} ${
          isMobile ? styles.mobile : styles.desktop
        }`}
      >
        {sideNavRoutes.map((item) => {
          const hasSubItems = item.subItems && item.subItems.length > 0;

          if (hasSubItems) {
            const isOpen = openGroups[item.label] ?? false;

            return (
              <div key={item.label} className={styles.groupContainer}>
                <div
                  className={`${styles.groupHeader} ${isOpen ? styles.activeGroup : ""}`}
                  onClick={() => toggleGroup(item.label)}
                >
                  {item.icon ? <item.icon /> : null}
                  <span className={styles.groupLabel}>{item.label}</span>
                  <span>{isOpen ? "▾" : "▸"}</span>
                </div>

                {isOpen && item?.subItems && item?.subItems.length && (
                  <div className={styles.groupItems}>
                    {item?.subItems.map((sub) => (
                      <NavLink
                        key={sub.path}
                        to={sub.path!}
                        className={({ isActive }) =>
                          `${styles.navOption} ${styles.subOption} ${isActive ? styles.active : ""}`
                        }
                      >
                        {sub.icon ? <sub.icon /> : null}
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.path}
              to={item.path!}
              className={({ isActive }) => `${styles.navOption} ${isActive ? styles.active : ""}`}
            >
              {item.icon ? <item.icon /> : null}
              {item.label}
            </NavLink>
          );
        })}

        {/* DISCLAIMER */}
        <div className={styles.disclaimer}>
          <Alert severity="warning" variant="standard">
            <AlertTitle>Disclaimer</AlertTitle>
            Data, insights, and results are experimental and for reference only.
            <br />
            <strong>Not a financial advice.</strong>
          </Alert>
        </div>
      </div>
    </>
  );
};

export default SideNavBar;
