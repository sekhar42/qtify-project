import React from "react";
import styles from "./Search.module.css";
import { ReactComponent as SearchIcon } from "../../assets/search-icon.svg";
import { styled } from "@mui/system";
import { truncate } from "../../helpers/helpers";
import { useNavigate } from "react-router-dom";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";

/* Keep MUI overrides for listbox and basic input behaviour.
   We use a fixed width and remove default outlines so CSS can fully control appearance. */
const StyledAutocomplete = styled(Autocomplete)(({ theme }) => ({
  width: 520,
  "& .MuiInputBase-root": {
    color: "#000000",
    backgroundColor: "transparent",
    border: "none",
    borderRadius: "28px",
    paddingRight: 0,
    height: 48,
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
  "& .MuiAutocomplete-listbox": {
    backgroundColor: "var(--color-black)",
    color: "#000000",
    maxHeight: "400px",
    overflowY: "auto",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "8px",
    marginTop: 6,
  },
  "& .Mui-focused": {
    
  },
  "& li:active": {
    backgroundColor: "#222",
    color: "white",
  },
}));

function Search({ searchData, placeholder = "Search a album of your choice" }) {
  const navigate = useNavigate();

  const handleSubmit = (event, value) => {
    event.preventDefault();
    if (value) {
      navigate(`/album/${value.slug}`);
    }
  };

  return (
    <div className={styles.container}>
      <form
        className={styles.wrapper}
        onSubmit={(e) => {
          e.preventDefault();
         
        }}
      >
        <div className={styles.searchBox}>
          <StyledAutocomplete
            options={Array.isArray(searchData) ? searchData : []}
            getOptionLabel={(option) => option.title}
            onChange={(event, value) => handleSubmit(event, value)}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={placeholder}
                variant="outlined"
                className={styles.search}
                InputProps={{
                  ...params.InputProps,
                  
                  endAdornment: null,
                  
                  classes: { input: styles.input },
                }}
              />
            )}
            renderOption={(props, option) => {
              const artists = option.songs.reduce((acc, song) => {
                acc.push(...song.artists);
                return acc;
              }, []);
              return (
                <li {...props} className={styles.listElement}>
                  <div>
                    <p className={styles.albumTitle}>{option.title}</p>
                    <p className={styles.albumArtists}>
                      {truncate(artists.join(", "), 40)}
                    </p>
                  </div>
                </li>
              );
            }}
          />
          
          <button
            className={styles.searchButton}
            type="button"
            onClick={() => {
             
              const active = document.querySelector(
                `.${styles.searchBox} .MuiAutocomplete-listbox li[aria-selected="true"]`
              );
              if (active) {
                active.click();
              } else {
                
                const input = document.querySelector(`.${styles.search} input`);
                if (input) input.blur();
              }
            }}
            aria-label="search"
          >
            <SearchIcon className={styles.searchIcon} />
          </button>
        </div>
      </form>
    </div>
  );
}

export default Search;