export default function SearchBar({searchTerm, setSearchTerm}) {

    return (
        <div className="search-container">
            <input className="search-input" type="text" 
            placeholder="Search assets..." 
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}/>
        </div>
    )
}