'use client';

export default function SearchModal({ isOpen, onClose }) {
  return (
    <div className={`search-modal${isOpen ? ' active' : ''}`} id="search-modal">
      <div className="search-modal-container">
        <div className="search-modal-header">
          <span className="search-logo">DIANCHI</span>
          <button className="search-close-btn" onClick={onClose} aria-label="Close Search">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="search-modal-body">
          <form className="search-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Search creations, materials, stories..." aria-label="Search site" />
            <button type="submit" aria-label="Submit search">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
