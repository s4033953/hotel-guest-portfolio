import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserList from "../components/UserList";
import { userApi } from "../services/api";

// Mock the API module so no real HTTP calls are made during tests
jest.mock("../services/api");

describe("UserList Component", () => {

  it("displays guests after data loads", async () => {
    // Tests that guest data is rendered on screen once the API returns successfully
    (userApi.getAllUsers as jest.Mock).mockResolvedValue([
      { id: 1, firstName: "John", lastName: "Doe", email: "john@test.com", hotelNumber: 101 }
    ]);

    render(<UserList />);

    await waitFor(() => {
      // Use getAllByText because "John" appears in both the name and email fields
      const elements = screen.getAllByText(/john/i);
      expect(elements.length).toBeGreaterThan(0);
    });
  });

  it("shows error when API fails", async () => {
    // Tests that an error message is shown when the API call fails
    // This ensures the component handles network errors gracefully
    (userApi.getAllUsers as jest.Mock).mockRejectedValue(new Error("Network error"));

    render(<UserList />);

    await waitFor(() => {
      expect(screen.getByText(/failed to fetch/i)).toBeInTheDocument();
    });
  });

  it("renders the add new guest form", async () => {
    // Tests that the form fields are present after loading finishes
    // so users can input guest details
    (userApi.getAllUsers as jest.Mock).mockResolvedValue([]);

    render(<UserList />);

    // Wait for loading to finish before checking for form fields
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/first name/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/last name/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    });
  });

});