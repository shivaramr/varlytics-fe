# SearchInput Component

A reusable search component with debounce functionality and dropdown results.

## Features

- ✨ Debounced search input
- 🔍 Real-time search results from API
- 📋 Dropdown with selectable results
- 🎯 Click-away listener for better UX
- ⌨️ Keyboard accessible
- 🎨 Fully styled with CSS modules
- 🔄 Loading states
- 🧹 Clear input functionality
- 🔗 Automatic URL search params update
- 🌐 Global state management via commonContext
- 🚀 **Smart popup behavior** - Dropdown always visible with intelligent positioning
  - Fixed positioning to overlay content
  - Automatically opens upward when space is limited below
  - Responsive to window resize and scroll
  - Works even inside containers with overflow hidden

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `placeholder` | `string` | No | `"Search stocks..."` | Placeholder text for the input field |
| `debounceDelay` | `number` | No | `500` | Delay in milliseconds before triggering the search |
| `onChange` | `(value: string) => void` | No | - | Callback function triggered when input value changes |
| `onResultSelect` | `(result: SearchResult) => void` | No | - | Callback function triggered when a result is selected |
| `className` | `string` | No | - | Additional CSS class for custom styling |
| `updateSearchParams` | `boolean` | No | `true` | Whether to update the URL search params when a result is selected |
| `searchParamKey` | `string` | No | `"symbol"` | The query parameter key to use in the URL (e.g., `?symbol=AAPL`) |

## Usage

### Basic Usage

```tsx
import SearchInput from "@/components/SearchInput";

function MyComponent() {
  return <SearchInput placeholder="Search for stocks..." />;
}
```

### With onChange Callback

```tsx
import SearchInput from "@/components/SearchInput";

function MyComponent() {
  const handleSearchChange = (value: string) => {
    console.log("Search value:", value);
  };

  return (
    <SearchInput
      placeholder="Search for stocks..."
      onChange={handleSearchChange}
    />
  );
}
```

### With Result Selection

```tsx
import SearchInput from "@/components/SearchInput";
import type { SearchResult } from "@/components/SearchInput/SearchInput.interface";

function MyComponent() {
  const handleResultSelect = (result: SearchResult) => {
    console.log("Selected:", result.symbol, result.name);
    // Do something with the selected result
  };

  return (
    <SearchInput
      placeholder="Search for stocks..."
      onResultSelect={handleResultSelect}
    />
  );
}
```

### With URL Search Params Update (Default Behavior)

```tsx
import SearchInput from "@/components/SearchInput";

function MyComponent() {
  // When a result is selected, the URL will automatically update
  // Example: /page?symbol=AAPL
  // If the result has a sub_symbol, it will use that instead
  // Example: /page?symbol=SUB_SYMBOL_VALUE
  return (
    <SearchInput
      placeholder="Search for stocks..."
      // updateSearchParams is true by default
      // searchParamKey is "symbol" by default
    />
  );
}
```

### Custom Search Param Key

```tsx
import SearchInput from "@/components/SearchInput";

function MyComponent() {
  // URL will update with custom key: /page?stock=AAPL
  return (
    <SearchInput
      placeholder="Search for stocks..."
      searchParamKey="stock"
    />
  );
}
```

### Disable URL Update

```tsx
import SearchInput from "@/components/SearchInput";

function MyComponent() {
  // URL will NOT update when a result is selected
  return (
    <SearchInput
      placeholder="Search for stocks..."
      updateSearchParams={false}
    />
  );
}
```

### Full Example with All Props

```tsx
import { useState } from "react";
import SearchInput from "@/components/SearchInput";
import type { SearchResult } from "@/components/SearchInput/SearchInput.interface";

function MyComponent() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedStock, setSelectedStock] = useState<SearchResult | null>(null);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    console.log("Current search value:", value);
  };

  const handleResultSelect = (result: SearchResult) => {
    setSelectedStock(result);
    console.log("Selected stock:", result);
    // URL will be updated automatically: /page?symbol=AAPL
  };

  return (
    <div>
      <SearchInput
        placeholder="Search for stocks..."
        debounceDelay={300}
        onChange={handleSearchChange}
        onResultSelect={handleResultSelect}
        className="custom-search"
        updateSearchParams={true}
        searchParamKey="symbol"
      />
      
      {selectedStock && (
        <div>
          <h3>Selected Stock:</h3>
          <p>Symbol: {selectedStock.symbol}</p>
          <p>Name: {selectedStock.name}</p>
          {selectedStock.is_index && <p>Type: Index</p>}
        </div>
      )}
    </div>
  );
}
```

### Accessing Search Value from Other Components

```tsx
import { useCommon } from "@/hooks";

function AnotherComponent() {
  const { state } = useCommon();
  
  // Access the selected search value from anywhere in the app
  console.log("Current search value:", state.searchValue);
  
  return (
    <div>
      <h3>Currently Selected:</h3>
      <p>{state.searchValue || "No stock selected"}</p>
    </div>
  );
}
```

## SearchResult Interface

```typescript
interface SearchResult {
  symbol: string;          // Stock symbol (e.g., "AAPL")
  name: string;            // Stock name (e.g., "Apple Inc.")
  is_index: boolean;       // Whether it's an index
  sub_symbol?: string;     // Optional sub-symbol
}
```

## Styling

The component uses CSS modules for styling. You can customize the appearance by:

1. **Using the className prop:**
   ```tsx
   <SearchInput className="my-custom-class" />
   ```

2. **Overriding CSS module classes:**
   Create your own CSS file and target the component classes:
   ```css
   .searchContainer {
     max-width: 800px;
   }
   
   .searchInput {
     font-size: 16px;
   }
   ```

## API Integration

The component uses the `useSearchResults` hook from `@/api/general` which:
- Fetches search results from the backend
- Uses React Query for caching and state management
- Only triggers when the search query is not empty
- Has a 5-minute stale time for cached results

## Popup Behavior

The dropdown results behave like a true popup with intelligent positioning:

### Automatic Position Detection
The component automatically detects available space and positions the dropdown optimally:
- **Opens downward** when there's sufficient space below the input
- **Opens upward** when space below is limited but more space is available above
- Uses fixed positioning to overlay content without pushing it down

### Always Visible
The dropdown will always be fully visible regardless of:
- Parent container scroll
- Parent container with `overflow: hidden`
- Limited viewport height
- Position on the screen

### Responsive Updates
The dropdown position updates automatically on:
- Window resize
- Page scroll
- Container scroll (with scroll event capture)

### Example: Testing Popup Behavior
```tsx
// The dropdown will open upward when near the bottom of the page
<div style={{ position: "absolute", bottom: "20px" }}>
  <SearchInput placeholder="Search near bottom..." />
</div>
```

## Notes

- The search is debounced to avoid excessive API calls
- The dropdown closes when clicking outside (click-away listener)
- Loading state is shown while fetching results
- Clear button appears when there's input text
- Empty state is shown when no results are found
- **URL search params are automatically updated** when a result is selected (default behavior)
  - By default, adds `?symbol=SELECTED_SYMBOL` to the URL
  - If the selected result has a `sub_symbol`, it will use that instead of `symbol` in the URL
  - Can be customized with `searchParamKey` prop or disabled with `updateSearchParams={false}`
- **Global state is automatically updated** - The selected value is stored in `commonContext.searchValue`
  - Other components can access the selected search value via `useCommon()` hook
  - Useful for coordinating state across the application

