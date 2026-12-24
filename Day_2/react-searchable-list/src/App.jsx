import { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";

function App() {

  // Store API users
  const [users, setUsers] = useState([]);

  // Store search input
  const [search, setSearch] = useState("");

  // Store submitted search
  const [submittedSearch, setSubmittedSearch] = useState("");

  // API states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Form validation
  const [validationError, setValidationError] = useState("");

  // Fetch users when component loads
  useEffect(() => {

    const controller = new AbortController();

    async function fetchUsers() {

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);

      } catch (err) {

        if (err.name !== "AbortError") {
          setError("Unable to load users. Please try again.");
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    fetchUsers();

    // Cleanup function
    return () => {
      controller.abort();
    };

  }, []);

  // Handle search input
  function handleSearchChange(value) {
    setSearch(value);

    if (validationError) {
      setValidationError("");
    }
  }

  // Handle form submission
  function handleSearch(event) {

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

  // Filter users by name or email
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
        {loading && (
          <div className="status-message">
            Loading users...
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="status-message error">
            {error}
          </div>
        )}

        {/* Success and Empty States */}
        {!loading && !error && (
          <section className="users-section">

            {filteredUsers.length > 0 ? (

              <>
                <h2>
                  {submittedSearch
                    ? "Search Results"
                    : "All Users"}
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