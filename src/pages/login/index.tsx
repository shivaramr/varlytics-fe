import { useAuth } from "@/hooks";
import { Button, TextField } from "@mui/material";
import AuthLayout from "@/layouts/AuthLayout";
import styles from "./style.module.css";

const Login = () => {
    const { dispatch } = useAuth();
  
  const onSubmit = () => {
    // Handle form submission
    dispatch({ type: 'LOGIN' })
  };

  return (
    <AuthLayout>
      <TextField
        label="Username"
        variant="outlined"
        className={styles.inputField}
      />
      <TextField
        label="Password"
        variant="outlined"
        className={styles.inputField}
        type="password"
      />
      <Button variant="contained" color="primary" fullWidth onClick={onSubmit}>
        Login
      </Button>
    </AuthLayout>
  );
};

export default Login;
