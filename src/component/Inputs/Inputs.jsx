import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function Inputs() {
  const [success, setSuccess] = useState(false);

  const fieldNames = [
    "firstName", "lastName","email", "age", "phone", "address", "city",
    "country", "zip", "username", "password", "rePassword", "gender",
    "dateOfBirth", "language", "company", "skills","linkdin",
    "experience", "github"
  ];
    const prettify = (name) =>
    name
      .replace(/([A-Z])/g, " $1") 
      .replace(/^./, (str) => str.toUpperCase());

  const initialValues = {};
  fieldNames.forEach((field) => {
    initialValues[field] = "";
  });

  const validationRules = {};
  fieldNames.forEach((field) => {
   let label = prettify(field);
    let rule = Yup.string().required(`${label} is required`);

    if (field === "email")
      rule = Yup.string().email("Invalid email").required("Email is required");

    if (field === "age")
      rule = Yup.number()
        .typeError("Age must be a number")
        .min(1, "Too low")
        .max(120, "Too high")
        .required("Age is required");

    if (field === "phone")
      rule = Yup.string()
        .matches(/^(\+?\d{10,15})$/, "Invalid phone")
        .required("Phone is required");

    if (field === "password")
      rule = Yup.string().required("Password is required").matches(/^[a-zA-Z0-9!@#$%^&*]{6,16}$/, "Enter valid password at least 6 characters");

    if (field === "rePassword")
      rule = Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm password");

    if (field === "gender")
      rule = Yup.string().required("Select gender");

    validationRules[field] = rule; 
  });

  const validationSchema = Yup.object(validationRules);

  const registerForm = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log("Submitted Data:", values);
      setSuccess(true);
      resetForm();
      setTimeout(() => setSuccess(false), 3000);
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">
        20 Input Fields Form
      </h1>

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded mb-4 w-full max-w-5xl text-center">
          Form submitted successfully!
        </div>
      )}

      <form
        onSubmit={registerForm.handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 w-full max-w-5xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fieldNames.map((name) => (
            <div key={name} className="flex flex-col">
              <label
                htmlFor={name}
                className="text-gray-700 font-semibold mb-1 capitalize"
              >
                {prettify(name)}
              </label>

              {name === "gender" ? (
                <select
                  id="gender"
                  name="gender"
                  value={registerForm.values.gender}
                  onChange={registerForm.handleChange}
                  onBlur={registerForm.handleBlur}
                  className={`border ${
                    registerForm.errors.gender && registerForm.touched.gender
                      ? "border-red-500"
                      : "border-gray-300"
                  } rounded-md p-2 focus:ring-2 focus:ring-pink-500`}
                >
                  <option value="">Select Gender</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                </select>
              ) : (
                <input
                  type={
                    name.includes("password")
                      ? "password"
                      : name === "email"
                      ? "email"
                      : name === "dateOfBirth"
                      ? "date"
                      : name === "age"
                      ? "number"
                      : "text"
                  }
                  id={name}
                  name={name}
                  value={registerForm.values[name]}
                  onChange={registerForm.handleChange}
                  onBlur={registerForm.handleBlur}
                  className={`border ${
                    registerForm.errors[name] && registerForm.touched[name]
                      ? "border-red-500"
                      : "border-gray-300"
                  } rounded-md p-2 focus:ring-2 focus:ring-pink-500 outline-0`}
                />
              )}

              {registerForm.errors[name] && registerForm.touched[name] && (
                <p className="text-red-500 text-sm mt-1">
                  {registerForm.errors[name]}
                </p>
              )}
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg font-semibold mt-6"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
