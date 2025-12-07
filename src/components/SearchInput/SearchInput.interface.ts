export interface SearchResult {
  symbol: string;
  name: string;
  is_index: boolean;
  sub_symbol?: string;
}

export interface SearchInputProps {
  placeholder?: string;
  debounceDelay?: number;
  onChange?: (value: string) => void;
  onResultSelect?: (result: SearchResult) => void;
  className?: string;
  updateSearchParams?: boolean;
  searchParamKey?: string;
}

