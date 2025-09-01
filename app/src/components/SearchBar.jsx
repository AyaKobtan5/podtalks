import React, { useCallback } from "react";
import PropTypes from "prop-types"; // Importing PropTypes for type-checking.

const SearchBar = ({ searchTerm, setSearchTerm }) => {
    // Debounce function to limit how frequently setSearchTerm can be called.
    const debounce = (func, delay) => {
        let timeout;
        return (...args) => {
            clearTimeout(timeout); // Clears the timeout on each function call.
            timeout = setTimeout(() => {
                func(...args); // Calls the function after the specified delay.
            }, delay);
        };
    };

    // useCallback to memoize the debounced function to ensure it does not change on every render.
    const handleChange = useCallback(
        debounce((value) => {
            setSearchTerm(value); // Updates the searchTerm state with the debounced value.
        }, 300), // Debounce delay set to 300 milliseconds.
        [setSearchTerm] // Dependency array includes setSearchTerm to recreate the memoized function if setSearchTerm changes.
    );

    return (
        <div className="form-group">
            <label htmlFor="search-input">Search</label>
            <input
                id="search-input"
                type="text"
                className="form-control"
                placeholder="Search..." // Placeholder text for the search input.
                value={searchTerm} // Controlled component with searchTerm as the value.
                onChange={(e) => handleChange(e.target.value)} // Handle changes with the debounced handleChange function.
            />
        </div>
    );
};

// PropTypes validation to ensure the right props are passed to the component.
SearchBar.propTypes = {
    searchTerm: PropTypes.string.isRequired, // searchTerm must be a string.
    setSearchTerm: PropTypes.func.isRequired, // setSearchTerm must be a function.
};

export default SearchBar;
