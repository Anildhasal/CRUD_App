import React, { useEffect, useState } from "react";

const initialState = {
  name: "",
  email: "",
  phone: "",
  address: ""
};

const ProfileForm = ({ onSubmit, editProfile, clearEdit }) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editProfile) {
      setFormData({
        name: editProfile.name || "",
        email: editProfile.email || "",
        phone: editProfile.phone || "",
        address: editProfile.address || ""
      });
    } else {
      setFormData(initialState);
    }
  }, [editProfile]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Enter valid email";
      }
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }
    
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    onSubmit(formData);
    setFormData(initialState);
    setErrors({});
  };

  const handleCancel = () => {
    setFormData(initialState);
    setErrors({});
    clearEdit();
  };

  return (
    <div className="card shadow p-4 mb-4">
      <h3 className="mb-3">{editProfile ? "Update Profile" : "Create Profile"}</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter name"
          />
          {errors.name && <small className="text-danger">{errors.name}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="text"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
          {errors.email && <small className="text-danger">{errors.email}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            type="text"
            className="form-control"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone"
          />
          {errors.phone && <small className="text-danger">{errors.phone}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <textarea
            className="form-control"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter address"
            rows="3"
          ></textarea>
          {errors.address && <small className="text-danger">{errors.address}</small>}
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {editProfile ? "Update Profile" : "Add Profile"}
          </button>

          {editProfile && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;