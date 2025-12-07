import { useEffect, useState } from "react";
import { useSearchResults } from "@/api/general";
import { Autocomplete, Box, TextField } from "@mui/material";
import type { GridRenderEditCellParams } from "@mui/x-data-grid";
import type { StockOption } from "./SymbolEditCell.interface";
import styles from "./styles";

const SymbolEditCell = (props: GridRenderEditCellParams) => {
  const { id, value, api, field } = props;
  const [inputValue, setInputValue] = useState(value || "");
  const [debouncedValue, setDebouncedValue] = useState("");

  // Debounce the input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 500);
    return () => clearTimeout(timer);
  }, [inputValue]);

  const { data: searchResults = [], isLoading } = useSearchResults(
    debouncedValue,
    debouncedValue.length > 0
  );

  const handleChange = (
    _event: React.SyntheticEvent,
    newValue: StockOption | null
  ) => {
    if (newValue) {
      const symbolValue = newValue.sub_symbol || newValue.symbol;
      api.setEditCellValue({ id, field, value: symbolValue });
      api.stopCellEditMode({ id, field });
    }
  };

  const handleInputChange = (
    _event: React.SyntheticEvent,
    newInputValue: string
  ) => {
    setInputValue(newInputValue);
    setDebouncedValue(newInputValue);
  };

  return (
    <Autocomplete
      value={null}
      inputValue={inputValue}
      onInputChange={handleInputChange}
      onChange={handleChange}
      options={searchResults}
      getOptionLabel={(option) => `${option.symbol} - ${option.name}`}
      loading={isLoading}
      fullWidth
      autoFocus
      openOnFocus
      sx={styles.autoComplete}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search symbol..."
          variant="standard"
          autoFocus
          sx={styles.textField}
        />
      )}
      renderOption={(props, option) => {
        const { key, ...restProps } =
          props as React.HTMLAttributes<HTMLLIElement> & { key: string };
        return (
          <li key={key} {...restProps}>
            <Box>
              <Box component="span" sx={styles.symbol}>
                {option.symbol}
              </Box>
              <Box component="span" sx={styles.name}>
                {option.name}
              </Box>
              {option.sub_symbol && (
                <Box component="span" sx={styles.subSymbol}>
                  ({option.sub_symbol})
                </Box>
              )}
              {option.is_index && (
                <Box component="span" sx={styles.index}>
                  [Index]
                </Box>
              )}
            </Box>
          </li>
        );
      }}
    />
  );
};

export default SymbolEditCell;
