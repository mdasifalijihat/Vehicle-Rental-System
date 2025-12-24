import { useForm } from "react-hook-form";
import api from "../api/axios";

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const { register, handleSubmit } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await api.post("/auth/signin", data);
      localStorage.setItem("token", res.data.data.token);
      alert("Login successful");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
        <input placeholder="Email" {...register("email", { required: true })} />
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

const styles = {
  container: { maxWidth: 400, margin: "100px auto" },
  form: { display: "flex", flexDirection: "column", gap: 10 },
};
