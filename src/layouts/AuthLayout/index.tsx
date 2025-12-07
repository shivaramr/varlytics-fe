import style from "./style.module.css";

const AuthLayout = (props: { children: React.ReactNode }) => {
  const { children } = props;
  return (
    <main className={style.mainContainer}>
      <div className={style.containerBox}>{children}</div>
    </main>
  );
};

export default AuthLayout;
