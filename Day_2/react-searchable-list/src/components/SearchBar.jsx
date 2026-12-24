function SearchBar({
  search,
  setSearch,
  onSearch,
  error
}) {
  return (
    <div className="search-section">

      <form onSubmit={onSearch}>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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