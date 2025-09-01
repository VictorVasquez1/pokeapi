import { useState } from "react";
import Input from "./Input";
import { useAuth } from "../context/Auth-Context";
import { GrayButton } from "./GrayButton";


const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const {login} = useAuth();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login(formData)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

    return (
      <form onSubmit={handleSubmit}>
        <Input 
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            label="Email"   
        />
        <Input 
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="******"
            label="Password"   
        />
        <GrayButton type="submit">Login</GrayButton>
      </form>
    )
}

export default LoginForm;