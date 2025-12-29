import * as Yup from "yup";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik, Form, FormikProvider } from "formik";
import {
  Stack,
  TextField,
  IconButton,
  InputAdornment,
  Alert,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import Iconify from "../../../components/Iconify";

export default function LoginForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const LoginSchema = Yup.object().shape({
    username: Yup.string().required("Username required"),
    password: Yup.string().required("Password required"),
  });

  const formik = useFormik({
    initialValues: {
      username: "admin",
      password: "admin",
    },
    validationSchema: LoginSchema,
    onSubmit: () => {
      // ✅ FAKE USER (NO BACKEND)
      const fakeUser = {
        username: "admin",
        roles: ["ROLE_ADMIN"],
        accessToken: "dummy-token",
      };

      localStorage.setItem("user", JSON.stringify(fakeUser));

      navigate("/dashboard/app", { replace: true });
    },
  });

  const { errors, touched, handleSubmit, getFieldProps } = formik;

  return (
    <FormikProvider value={formik}>
      <Form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Username"
            {...getFieldProps("username")}
            error={touched.username && Boolean(errors.username)}
            helperText={touched.username && errors.username}
          />

          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            {...getFieldProps("password")}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    <Iconify
                      icon={
                        showPassword
                          ? "eva:eye-fill"
                          : "eva:eye-off-fill"
                      }
                    />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            error={touched.password && Boolean(errors.password)}
            helperText={touched.password && errors.password}
          />

          <LoadingButton fullWidth type="submit" variant="contained">
            Login
          </LoadingButton>
        </Stack>
      </Form>
    </FormikProvider>
  );
}
