export default function SearchBar({searchTerm, setSearchTerm}) {

    return (
        <div className="search-container">
            <input className="search-input" type="text" 
            placeholder="Search assets by device name, manufacturer or serial number" 
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}/>
        </div>
    )
}