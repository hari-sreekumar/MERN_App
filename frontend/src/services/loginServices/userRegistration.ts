import type { ApiResponse, User, UserRegistrationData } from "../../types";
import { API_BASE_URL } from "../../config/api";

/**
 * Register a new user by sending credentials to the backend
 * @param userData - User registration data (username, email, password)
 * @returns Promise with API response
 */
export const registerUser = async (
  userData: UserRegistrationData,
): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return data;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "An error occurred";
    return {
      message: "Registration failed",
      error: errorMessage,
    };
  }
};

/**
 * Login user with email and password
 * @param email - User email
 * @param password - User password
 * @returns Promise with API response
 */
export const loginUser = async (
  email: string,
  password: string,
): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "An error occurred";
    return {
      message: "Login failed",
      error: errorMessage,
    };
  }
};

/**
 * Get all users
 * @returns Promise with users list or error
 */
export const getAllUsers = async (): Promise<User[] | { error: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    return data;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "An error occurred";
    return {
      error: errorMessage,
    };
  }
};
