import { useState } from "react";
import { useAuth, useCommon } from "@/hooks";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import MenuIcon from "@mui/icons-material/Menu";
import styles from "./style.module.css";

const TopNavBar = () => {
  const { dispatch } = useAuth();
  const { dispatch: commonDispatch } = useCommon();

  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  const handleClickAway = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    console.log("Logging out...");
    dispatch({ type: "LOGOUT" });
    setOpen(false);
  };

  const toggleSideNav = () => { 
    commonDispatch({ type: "TOGGLE_SIDENAV" });
   }
   
  return (
    <nav className={styles.topNavMain}>
      <div className={styles.brand}>
        <div
          className={styles.brandIcon}
          onClick={toggleSideNav}
        >
          <MenuIcon color="primary" />
        </div>
        <h4>Varlytics</h4>
      </div>

      <ClickAwayListener onClickAway={handleClickAway}>
        <div className={styles.userWrapper}>
          <div className={styles.userAvatar} onClick={handleToggle}>
            RS
          </div>

          {open ? (
            <div className={styles.userDropdown}>
              <div className={styles.dropdownItem} onClick={handleLogout}>
                Logout
              </div>
            </div>
          ) : null}
        </div>
      </ClickAwayListener>
    </nav>
  );
};

export default TopNavBar;
