import React, { useEffect, useState } from "react";
import ProfileForm from "../components/ProfileForm";
import ProfileList from "../components/ProfileList";
import {
  getAllProfiles,
  createProfile,
  updateProfile,
  deleteProfile
} from "../services/profileService";

const Home = () => {
  const [profiles, setProfiles] = useState([]);
  const [editProfile, setEditProfile] = useState(null);
  const [message, setMessage] = useState("");

  const fetchProfiles = async () => {
    try {
      const response = await getAllProfiles();
      setProfiles(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      if (editProfile) {
        const response = await updateProfile(editProfile._id, formData);
        setMessage(response.data.message);
        setEditProfile(null);
      } else {
        const response = await createProfile(formData);
        setMessage(response.data.message);
      }

      fetchProfiles();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (profile) => {
    setEditProfile(profile);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this profile?");
    if (!confirmDelete) return;

    try {
      const response = await deleteProfile(id);
      setMessage(response.data.message);
      fetchProfiles();
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed");
    }
  };

  const clearEdit = () => {
    setEditProfile(null);
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Profile CRUD Application</h1>

      {message && (
        <div className="alert alert-info" role="alert">
          {message}
        </div>
      )}

      <ProfileForm
        onSubmit={handleSubmit}
        editProfile={editProfile}
        clearEdit={clearEdit}
      />

      <ProfileList
        profiles={profiles}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Home;