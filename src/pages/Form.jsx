import React from "react";

export default function Form({ initialValues, onSubmit, submitting }) {
  const [form, setForm] = React.useState(
    initialValues || { name: "", email: "", phone: "" }
  );

  React.useEffect(() => {
    if (initialValues) setForm(initialValues);
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <h2 className="users-title">
        {initialValues ? "Edit User" : "Create User"}
      </h2>

      <p className="text-muted mt-2">
        {initialValues
          ? "Modify the fields below and save changes."
          : "Enter user information to add a new user."}
      </p>

      <div className="form-row mt-4">
        <div className="form-group">
          <label>Name</label>
          <input
            required
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            required
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 9876543210"
            className="input-field"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary mt-4"
      >
        {submitting ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
