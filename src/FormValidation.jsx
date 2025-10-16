import React, { useState } from "react";

function FormValidation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formValid, setFormValid] = useState(false);

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
      setEmailError("Invalid email address");
      setFormValid(false);
    } else {
      setEmailError("");
      if (password.trim() !== "") {
        setFormValid(true);
      }
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (value.trim() !== "" && emailError === "") {
      setFormValid(true);
    } else {
      setFormValid(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  };

  return (
    <div style={{ margin: "50px", textAlign: "center" }}>
      <h2>Form Validation</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter Email"
            value={email}
            onChange={handleEmailChange}
            style={{ padding: "8px", width: "250px" }}
          />
          <br />
          {emailError && <span style={{ color: "red" }}>{emailError}</span>}
        </div>
        <br />
        <div>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={handlePasswordChange}
            style={{ padding: "8px", width: "250px" }}
          />
        </div>
        <br />
        <button
          type="submit"
          disabled={!formValid}
          style={{
            padding: "8px 16px",
            backgroundColor: formValid ? "#4CAF50" : "#ccc",
            color: "white",
            border: "none",
            cursor: formValid ? "pointer" : "not-allowed",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormValidation;
