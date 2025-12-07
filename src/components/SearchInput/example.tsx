/**
 * Example usage of the SearchInput component
 * This file demonstrates various ways to use the SearchInput component
 */

import { useState } from "react";
import SearchInput from "./index";
import type { SearchResult } from "./SearchInput.interface";
import { useCommon } from "@/hooks";

// Example 1: Basic Usage
export function BasicSearchExample() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Basic Search</h2>
      <SearchInput placeholder="Search for stocks..." />
    </div>
  );
}

// Example 2: With onChange Callback
export function SearchWithOnChangeExample() {
  const [currentValue, setCurrentValue] = useState("");

  const handleSearchChange = (value: string) => {
    setCurrentValue(value);
    console.log("Current search value:", value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search with onChange</h2>
      <SearchInput
        placeholder="Search for stocks..."
        onChange={handleSearchChange}
      />
      <p style={{ marginTop: "10px" }}>
        Current value: <strong>{currentValue}</strong>
      </p>
    </div>
  );
}

// Example 3: With Result Selection and URL Update (Default Behavior)
export function SearchWithResultSelectionExample() {
  const [selectedStock, setSelectedStock] = useState<SearchResult | null>(null);

  const handleResultSelect = (result: SearchResult) => {
    setSelectedStock(result);
    console.log("Selected stock:", result);
    // URL will automatically update: ?symbol=AAPL or ?symbol=SUB_SYMBOL if sub_symbol exists
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search with Result Selection + URL Update</h2>
      <p style={{ color: "#666", fontSize: "14px" }}>
        When you select a result, the URL will update with <code>?symbol=SELECTED_SYMBOL</code>
        <br />
        <small>If the result has a sub_symbol, it will use that instead</small>
      </p>
      <SearchInput
        placeholder="Search for stocks..."
        onResultSelect={handleResultSelect}
        // updateSearchParams is true by default
      />
      
      {selectedStock && (
        <div style={{ marginTop: "20px", padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h3>Selected Stock:</h3>
          <p><strong>Symbol:</strong> {selectedStock.symbol}</p>
          <p><strong>Name:</strong> {selectedStock.name}</p>
          <p><strong>Type:</strong> {selectedStock.is_index ? "Index" : "Stock"}</p>
          {selectedStock.sub_symbol && (
            <p><strong>Sub-symbol:</strong> {selectedStock.sub_symbol}</p>
          )}
          <p style={{ marginTop: "10px", fontSize: "12px", color: "#666" }}>
            Check the URL - it now contains: <code>?symbol={selectedStock.sub_symbol || selectedStock.symbol}</code>
          </p>
        </div>
      )}
    </div>
  );
}

// Example 4: Complete Example with All Features
export function CompleteSearchExample() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedStock, setSelectedStock] = useState<SearchResult | null>(null);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    // Clear selected stock when user starts typing again
    if (value !== searchValue) {
      setSelectedStock(null);
    }
  };

  const handleResultSelect = (result: SearchResult) => {
    setSelectedStock(result);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Complete Search Example</h2>
      
      <SearchInput
        placeholder="Search for stocks or indices..."
        debounceDelay={300}
        onChange={handleSearchChange}
        onResultSelect={handleResultSelect}
      />
      
      <div style={{ marginTop: "20px" }}>
        <p>Current search value: <strong>{searchValue || "(empty)"}</strong></p>
        
        {selectedStock && (
          <div style={{ 
            marginTop: "15px", 
            padding: "15px", 
            backgroundColor: "#f5f5f5",
            borderRadius: "8px" 
          }}>
            <h3 style={{ marginTop: 0 }}>✅ Selected Stock</h3>
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "8px" }}>
              <strong>Symbol:</strong>
              <span>{selectedStock.symbol}</span>
              
              <strong>Name:</strong>
              <span>{selectedStock.name}</span>
              
              <strong>Type:</strong>
              <span>{selectedStock.is_index ? "📊 Index" : "📈 Stock"}</span>
              
              {selectedStock.sub_symbol && (
                <>
                  <strong>Sub-symbol:</strong>
                  <span>{selectedStock.sub_symbol}</span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Example 5: Custom Search Param Key
export function CustomSearchParamKeyExample() {
  const [selectedStock, setSelectedStock] = useState<SearchResult | null>(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Custom Search Param Key</h2>
      <p style={{ color: "#666", fontSize: "14px" }}>
        This example uses <code>stock</code> instead of <code>symbol</code> as the URL parameter
      </p>
      <SearchInput
        placeholder="Search for stocks..."
        searchParamKey="stock"
        onResultSelect={setSelectedStock}
      />
      {selectedStock && (
        <p style={{ marginTop: "10px", fontSize: "14px" }}>
          URL now contains: <code>?stock={selectedStock.symbol}</code>
        </p>
      )}
    </div>
  );
}

// Example 6: Disable URL Update
export function DisableUrlUpdateExample() {
  const [selectedStock, setSelectedStock] = useState<SearchResult | null>(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Disable URL Update</h2>
      <p style={{ color: "#666", fontSize: "14px" }}>
        This example does NOT update the URL when a result is selected
      </p>
      <SearchInput
        placeholder="Search for stocks..."
        updateSearchParams={false}
        onResultSelect={setSelectedStock}
      />
      {selectedStock && (
        <p style={{ marginTop: "10px", fontSize: "14px", color: "#28a745" }}>
          ✓ Selected: {selectedStock.symbol} (URL not modified)
        </p>
      )}
    </div>
  );
}

// Example 7: Accessing Search Value from CommonContext
export function AccessCommonContextExample() {
  const { state } = useCommon();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Access Search Value from CommonContext</h2>
      <p style={{ color: "#666", fontSize: "14px" }}>
        The selected value is automatically stored in commonContext and can be accessed from any component
      </p>
      
      <SearchInput placeholder="Search for stocks..." />
      
      <div style={{ 
        marginTop: "20px", 
        padding: "15px", 
        backgroundColor: "#f0f8ff",
        borderRadius: "8px",
        border: "1px solid #1976d2"
      }}>
        <h3 style={{ marginTop: 0, color: "#1976d2" }}>Global State Value</h3>
        <p>
          <strong>commonContext.searchValue:</strong>{" "}
          <code style={{ 
            backgroundColor: "#fff", 
            padding: "4px 8px", 
            borderRadius: "4px",
            fontSize: "14px"
          }}>
            {state.searchValue || "(empty)"}
          </code>
        </p>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
          This value can be accessed from any component using <code>useCommon()</code> hook
        </p>
      </div>
    </div>
  );
}

// Example 8: Popup Behavior Demo - Works even near bottom of screen
export function PopupBehaviorExample() {
  return (
    <div style={{ minHeight: "100vh", padding: "20px", position: "relative" }}>
      <h2>Popup Behavior Demo</h2>
      <p style={{ color: "#666", fontSize: "14px", marginBottom: "30px" }}>
        The dropdown behaves like a true popup with intelligent positioning:
        <br />• <strong>Fixed positioning:</strong> Overlays content without pushing it down
        <br />• <strong>Smart positioning:</strong> Opens upward if there's no space below
        <br />• <strong>Always visible:</strong> Works even with parent containers that have overflow hidden
        <br />• <strong>Responsive:</strong> Adjusts position on scroll and resize
      </p>

      {/* Search at the top */}
      <div style={{ marginBottom: "40px" }}>
        <h3>Search at the Top (opens downward)</h3>
        <SearchInput placeholder="Search for stocks..." />
      </div>

      {/* Spacer content */}
      <div style={{ 
        height: "calc(100vh - 400px)", 
        backgroundColor: "#f5f5f5", 
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#999",
        marginBottom: "40px"
      }}>
        Scroll down to see the bottom example...
      </div>

      {/* Search near the bottom */}
      <div style={{ 
        position: "absolute", 
        bottom: "20px", 
        left: "20px", 
        right: "20px" 
      }}>
        <h3>Search at the Bottom (opens upward)</h3>
        <p style={{ color: "#666", fontSize: "14px", marginBottom: "10px" }}>
          This search input has limited space below. The dropdown will automatically open upward!
        </p>
        <SearchInput placeholder="Try searching here..." />
      </div>
    </div>
  );
}

