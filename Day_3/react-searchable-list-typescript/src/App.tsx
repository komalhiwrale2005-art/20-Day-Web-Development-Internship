import { useState, useEffect } from "react";
import type { FormEvent } from "react";

import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";

import type { User, ApiStatus } from "./types/user";

function App() {

  // Store API users
  const [users, setUsers] = useState<User[]>([]);

  // Store search input
  const [search, setSearch] = useState<string>("");

  // Store submitted search
  const [submittedSearch, setSubmittedSearch] = useState<string>("");

  // Manage API status
  const [status, setStatus] = useState<ApiStatus>("loading");

  // Store API error
  const [error, setError] = useState<string>("");

  // Store validation error
  const [validationError, setValidationError] = useState<string>("");

  // Fetch API data
  useEffect(() => {

    const controller = new AbortController();

    async function fetchUsers(): Promise<void> {

      try {
        setStatus("loading");
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          {
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json() as User[];

        setUsers(data);

        setStatus(data.length > 0 ? "success" : "empty");

      } catch (err: unknown) {

        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load users."
        );

        setStatus("error");
      }
    }

    fetchUsers();

    // Cleanup function
    return () => {
      controller.abort();
    };

  }, []);

  // Handle search input
  function handleSearchChange(value: string): void {

    setSearch(value);

    if (validationError) {
      setValidationError("");
    }
  }

  // Handle form submission
  function handleSearch(event: FormEvent<HTMLFormElement>): void {

    event.preventDefault();

    const searchValue = search.trim();

    if (searchValue.length === 0) {
      setValidationError("Please enter a name or email.");
      return;
    }

    if (searchValue.length < 2) {
      setValidationError("Enter at least 2 characters.");
      return;
    }

    setValidationError("");
    setSubmittedSearch(searchValue);
  }

  // Filter users
  const filteredUsers = users.filter((user) => {

    return (
      user.name.toLowerCase().includes(submittedSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(submittedSearch.toLowerCase())
    );

  });

  return (
    <div className="app-container">

      <header className="page-header">
        <h1>User Directory</h1>
        <p>Search and explore user information.</p>
      </header>

      <main>

        <SearchBar
          search={search}
          setSearch={handleSearchChange}
          onSearch={handleSearch}
          error={validationError}
        />

        {/* Loading State */}
        {status === "loading" && (
          <div className="status-message">
            Loading users...
          </div>
        )}

        {/* Error State */}
        {status === "error" && (
          <div className="status-message error">
            {error || "Unable to load users."}
          </div>
        )}

        {/* Success and Empty States */}
        {(status === "success" || status === "empty") && (

          <section className="users-section">

            {filteredUsers.length > 0 ? (

              <>
                <h2>
                  {submittedSearch ? "Search Results" : "All Users"}
                </h2>

                <p className="result-count">
                  {filteredUsers.length} users found
                </p>

                <div className="user-grid">

                  {filteredUsers.map((user) => (
                    <UserCard
                      key={user.id}
                      user={user}
                    />
                  ))}

                </div>
              </>

            ) : (

              <div className="status-message empty">
                {users.length === 0
                  ? "No users available."
                  : "No users found. Try another search."}
              </div>

            )}

          </section>
        )}

      </main>

      

    </div>
  );
}

export default App;