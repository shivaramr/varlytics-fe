import { useState } from "react";
import SearchInput from "@/components/SearchInput";
import { useAllSimulationResults } from "@/api/simulations";
import {
  allSimulationstableHeadings,
  getAllSimulationRowValues,
} from "./utils";
import styles from "./style";

const AllSimulations = () => {
  const [selectedQuery, setSelectedQuery] = useState<string>("");

  const { data, isLoading, error } = useAllSimulationResults(
    {
      stockSymbol: selectedQuery,
      num_simulations: 10000,
      num_days: 756,
      optimized: true,
    },
    selectedQuery.length > 0
  );

  const resultArr = data
    ? Object.keys(data.results).map((curr) => {
        const obj = { ...data.results[curr], name: curr };
        const valueArr = getAllSimulationRowValues(obj);
        return { ...obj, valueArr };
      })
    : [];

  return (
    <div style={styles.main}>
      <SearchInput
        // onChange={(val) => {
        //   if (!val) {
        //     setSelectedQuery("");
        //   }
        // }}
        onResultSelect={(val) => {
          setSelectedQuery(val.sub_symbol || val.symbol);
        }}
      />
      {isLoading && <p>Running simulations...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && (
        <>
          <h2>All simulations of for {selectedQuery}</h2>
          <div style={styles.content}>
            <div style={styles.headerRow}>
              {allSimulationstableHeadings.map((item, idx) => (
                <p key={item.name} style={idx ? {} : styles.alignStart}>
                  {item.name}
                </p>
              ))}
            </div>
            {resultArr.map((curr) => (
              <div style={styles.contentRow}>
                {curr.valueArr.map((subItem, idx) => (
                  <p style={idx ? {} : styles.firstCell}>{subItem.value}</p>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AllSimulations;
