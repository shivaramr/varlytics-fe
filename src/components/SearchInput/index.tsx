import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import CircularProgress from "@mui/material/CircularProgress";
import { useSearchResults } from "@/api/general";
import { useCommon } from "@/hooks";
import type { SearchInputProps, SearchResult } from "./SearchInput.interface";
import styles from "./style.module.css";

const SearchInput = ({
  placeholder = "Search stocks...",
  debounceDelay = 500,
  onChange,
  onResultSelect,
  className,
  updateSearchParams = true,
  searchParamKey = "symbol",
}: SearchInputProps) => {
  const [inputValue, setInputValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    openUpward: boolean;
  } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { dispatch: commonDispatch } = useCommon();

  // Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, debounceDelay);

    return () => {
      clearTimeout(timer);
    };
  }, [inputValue, debounceDelay]);

  // Call onChange callback when value changes
  useEffect(() => {
    if (onChange) {
      onChange(inputValue);
    }
  }, [inputValue, onChange]);

  // Fetch search results using the API
  const { data: searchResults, isLoading } = useSearchResults(
    debouncedValue,
    debouncedValue.length > 0
  );

  // Calculate dropdown position
  const calculateDropdownPosition = () => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const dropdownMaxHeight = 400; // Match CSS max-height
    const spacing = 4; // Gap between input and dropdown
    const viewportHeight = window.innerHeight;
    
    const spaceBelow = viewportHeight - rect.bottom;
    const spaceAbove = rect.top;
    
    // Determine if dropdown should open upward
    const shouldOpenUpward = spaceBelow < dropdownMaxHeight && spaceAbove > spaceBelow;
    
    setDropdownPosition({
      top: shouldOpenUpward ? undefined : rect.bottom + spacing,
      bottom: shouldOpenUpward ? viewportHeight - rect.top + spacing : undefined,
      left: rect.left,
      width: rect.width,
      openUpward: shouldOpenUpward,
    });
  };

  // Show dropdown when there are results and input is focused
  useEffect(() => {
    if (debouncedValue.length > 0 && searchResults && searchResults.length > 0) {
      setIsDropdownOpen(true);
      calculateDropdownPosition();
    }
  }, [searchResults, debouncedValue]);

  // Recalculate position on window resize or scroll
  useEffect(() => {
    if (!isDropdownOpen) return;

    const handlePositionUpdate = () => {
      calculateDropdownPosition();
    };

    window.addEventListener('resize', handlePositionUpdate);
    window.addEventListener('scroll', handlePositionUpdate, true);

    return () => {
      window.removeEventListener('resize', handlePositionUpdate);
      window.removeEventListener('scroll', handlePositionUpdate, true);
    };
  }, [isDropdownOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (value.length === 0) {
      setIsDropdownOpen(false);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    setInputValue(`${result.symbol} - ${result.name}`);
    setIsDropdownOpen(false);
    
    // Use sub_symbol if available, otherwise use symbol
    const paramValue = result.sub_symbol || result.symbol;
    
    // Update search params in the URL
    if (updateSearchParams) {
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set(searchParamKey, paramValue);
      setSearchParams(newSearchParams);
    }
    
    // Update searchValue in commonContext
    commonDispatch({ type: 'SET_SEARCH_VALUE', payload: paramValue });
    
    if (onResultSelect) {
      onResultSelect(result);
    }
  };

  const handleClear = () => {
    setInputValue("");
    setDebouncedValue("");
    setIsDropdownOpen(false);
    inputRef.current?.focus();
  };

  const handleClickAway = () => {
    setIsDropdownOpen(false);
  };

  const handleInputFocus = () => {
    if (debouncedValue.length > 0 && searchResults && searchResults.length > 0) {
      setIsDropdownOpen(true);
      calculateDropdownPosition();
    }
  };
  
  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <div ref={containerRef} className={`${styles.searchContainer} ${className || ""}`}>
        <div className={styles.inputWrapper}>
          <SearchIcon className={styles.searchIcon} />
          
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            placeholder={placeholder}
            className={styles.searchInput}
          />

          {isLoading && (
            <CircularProgress size={20} className={styles.loadingSpinner} />
          )}

          {!!inputValue.length && !isLoading && (
            <CloseIcon
              className={styles.clearIcon}
              onClick={handleClear}
            />
          )}
        </div>

        {isDropdownOpen && dropdownPosition && searchResults && searchResults.length > 0 && (
          <div 
            className={`${styles.dropdown} ${styles.dropdownFixed} ${
              dropdownPosition.openUpward ? styles.dropdownUpward : ''
            }`}
            style={{
              top: dropdownPosition.top !== undefined ? `${dropdownPosition.top}px` : 'auto',
              bottom: dropdownPosition.bottom !== undefined ? `${dropdownPosition.bottom}px` : 'auto',
              left: `${dropdownPosition.left}px`,
              width: `${dropdownPosition.width}px`,
            }}
          >
            {searchResults.map((result, index) => (
              <div
                key={`${result.symbol}-${index}`}
                className={styles.dropdownItem}
                onClick={() => handleResultClick(result)}
              >
                <div className={styles.resultMain}>
                  <span className={styles.resultSymbol}>{result.symbol}</span>
                  <span className={styles.resultName}>{result.name}</span>
                </div>
                {result.sub_symbol && (
                  <span className={styles.resultSubSymbol}>{result.sub_symbol}</span>
                )}
                {result.is_index && (
                  <span className={styles.indexBadge}>Index</span>
                )}
              </div>
            ))}
          </div>
        )}

        {isDropdownOpen && 
         dropdownPosition &&
         debouncedValue.length > 0 && 
         !isLoading && 
         searchResults && 
         searchResults.length === 0 && (
          <div 
            className={`${styles.dropdown} ${styles.dropdownFixed} ${
              dropdownPosition.openUpward ? styles.dropdownUpward : ''
            }`}
            style={{
              top: dropdownPosition.top !== undefined ? `${dropdownPosition.top}px` : 'auto',
              bottom: dropdownPosition.bottom !== undefined ? `${dropdownPosition.bottom}px` : 'auto',
              left: `${dropdownPosition.left}px`,
              width: `${dropdownPosition.width}px`,
            }}
          >
            <div className={styles.noResults}>No results found</div>
          </div>
        )}
      </div>
    </ClickAwayListener>
  );
};

export default SearchInput;
