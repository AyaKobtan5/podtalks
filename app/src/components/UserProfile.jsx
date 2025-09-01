import React, { useEffect, useState, useCallback } from "react";
import UserService from "../services/usersService";
import { toast } from "react-toastify";
import { TextField, Button, Typography, Container, Box, CircularProgress, Paper } from "@mui/material";

const UserProfile = () => {
    const [user, setUser] = useState({ username: "", email: "", phone: "" });
    const [loading, setLoading] = useState(true);
    const [isPhoneValid, setIsPhoneValid] = useState(true);

    useEffect(() => {
        loadUserProfile();
    }, []);

    // Fetch user profile from the backend
    const loadUserProfile = async () => {
        setLoading(true);
        try {
            const response = await UserService.getProfile();
            console.log("response data: " + response.user)
            setUser(response.user); //  response contains user profile data
        } catch (error) {
            toast.error("Failed to load user profile");
        } finally {
            setLoading(false);
        }
    };

    // Memoized input change handler for username and email
    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        setUser((prevUser) => ({ ...prevUser, [name]: value }));
    }, []);

    // Handle phone input changes and validate
    const handlePhoneChange = (e) => {
        const { value } = e.target;
        const phonePattern = /^[0-9]{10}$/; // Ensure phone number is 10 digits
        setIsPhoneValid(phonePattern.test(value)); // Update validation state
        setUser((prevUser) => ({ ...prevUser, phone: value }));
    };

    // Submit updated profile data to the backend
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isPhoneValid) {
            toast.error("Invalid phone number. Please enter a 10-digit number.");
            return;
        }

        try {
            await UserService.updateProfile(user);
            toast.success("Profile updated successfully!");
        } catch (error) {
            const errorMessage =
                error?.response?.data?.message || "Error updating profile. Please try again.";
            toast.error(errorMessage);
        }
    };

    if (loading) {
        return <div>Loading...</div>; // Show a loading indicator while fetching
    }
    return (
        <Box
        sx={{
            backgroundImage: "url('/images/istockphoto-1480290694-612x612.jpg')", // Use your background image
            backgroundSize: "cover", // Ensure the image covers the entire area
            backgroundPosition: "center", // Center the image
            minHeight: "100vh", // Full viewport height
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 2,
        }}
    >
        <Container maxWidth="sm">
            <Paper
                elevation={10}
                sx={{
                    padding: 4,
                    borderRadius: 4,
                    backgroundColor: "rgba(255, 255, 255, 0.9)", // Semi-transparent background
                    backdropFilter: "blur(5px)", // Add a subtle blur effect
                }}
            >
                <Typography
                    variant="h4"
                    align="center"
                    gutterBottom
                    sx={{ fontWeight: "bold", color: "#333" }}
                >
                    User Profile
                </Typography>
                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Username"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        name="username"
                        value={user.username}
                        onChange={handleInputChange}
                        required
                    />
                    <TextField
                        label="Email"
                        type="email"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        name="email"
                        value={user.email}
                        onChange={handleInputChange}
                        required
                    />
                    <TextField
                        label="Phone"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        name="phone"
                        value={user.phone}
                        onChange={handlePhoneChange}
                        error={!isPhoneValid}
                        helperText={!isPhoneValid ? "Phone number must be exactly 10 digits" : ""}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{
                            mt: 2,
                            backgroundColor: "#2575fc",
                            "&:hover": { backgroundColor: "#6a11cb" },
                        }}
                        disabled={!isPhoneValid || loading}
                    >
                        {loading ? "Updating..." : "Update Profile"}
                    </Button>
                </form>
            </Paper>
        </Container>
    </Box>    
    );
};

export default UserProfile;
