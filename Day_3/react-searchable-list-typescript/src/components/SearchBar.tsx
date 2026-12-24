import type { ChangeEvent, FormEvent } from "react";

// Define props
interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
  onSearch: (event: FormEvent<HTMLFormElement>) => void;
  error: string;
}

function SearchBar({
  search,
  setSearch,
  onSearch,
  error
}: SearchBarProps) {

  // Handle input change
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  return (
    <div className="search-section">

      <form onSubmit={onSearch}>

        <input
          type="text"
          value={search}
          onChange={handleChange}
          placeholder="Search users by name or email..."
        />

        <button type="submit">
          Search
        </button>

      </form>

      {error && (
        <p className="validation-error">
          {error}
        </p>
      )}

    </div>
  );
}

export default SearchBar;