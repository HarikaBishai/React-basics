import React, { useState } from "react";

type LoginFormT = {
  name: string;
  email: string;
  password: string;
};

type FormFeildsT = "name" | "email" | "password";

const LoginForm = () => {
  const [formData, setFormData] = useState<LoginFormT>({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (type: FormFeildsT, value: string) => {
    setFormData((prev) => {
      return { ...prev, [type]: value };
    });
    console.log(formData);
  };
  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        width: "500px",
        gap: "1rem",
      }}
    >
      <label htmlFor="name">Full Name</label>
      <input
        id="name"
        type="string"
        name="name"
        placeholder="Enter name"
        value={formData.name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          handleChange("name" as FormFeildsT, e.target.value)
        }
      />
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          handleChange("email" as FormFeildsT, e.target.value)
        }
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          handleChange("password" as FormFeildsT, e.target.value)
        }
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default LoginForm;
