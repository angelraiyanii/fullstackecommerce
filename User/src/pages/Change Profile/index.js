import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ChangeProfile = () => {
  const navigate = useNavigate();
  const [profilePic, setProfilePic] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Updated Profile Data:", data, "Profile Picture:", profilePic);
    alert("Profile updated successfully!");
    navigate("/account");
  };

  const handleFileChange = (event) => {
    setProfilePic(event.target.files[0]);
  };

  return (
    <div className="change-profile-page">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="profile-pic-container">
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>
        <br />
        <TextField
          label="Name"
          {...register("name", { required: "Name is required" })}
          error={!!errors.name}
          helperText={errors.name?.message}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Username"
          {...register("username", { required: "Username is required" })}
          error={!!errors.username}
          helperText={errors.username?.message}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Phone"
          {...register("phone", { required: "Phone number is required" })}
          error={!!errors.phone}
          helperText={errors.phone?.message}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Location"
          {...register("location", { required: "Location is required" })}
          error={!!errors.location}
          helperText={errors.location?.message}
          fullWidth
          margin="normal"
        />
        <Button type="submit" variant="contained" color="primary" fullWidth>
          Save Changes
        </Button>
        <br />
        <br />
        <Button
          variant="outlined"
          color="secondary"
          fullWidth
          onClick={() => navigate("/myaccount")}
        >
          Cancel
        </Button>
      </form>
    </div>
  );
};

export default ChangeProfile;