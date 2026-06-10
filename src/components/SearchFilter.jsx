function SearchFilter({ searchTerm, onSearchChange, filteredItems }) {
  return (
    <section className="card">
      <h2>3. Build a search filter</h2>
      <label className="search-row">
        Search:
        <input
          type="text"
          value={searchTerm}
          onChange={onSearchChange}
          placeholder="Search term"
        />
      </label>

      <div className="filtered-list">
        {filteredItems.length === 0 ? (
          <p className="empty-state">No matching items.</p>
        ) : (
          <ul>
            {filteredItems.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default SearchFilter;
