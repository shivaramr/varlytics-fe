/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import SearchInput from "@/components/SearchInput";
import { Button, MenuItem, Select } from "@mui/material";
import { useAvailableSimulations, useSpecificSimulation } from "@/api/simulations";
import StockSimResults from "../StockSimResults";
import { useStockSimStates } from "@/contexts/stockSimulation/stockSimulationContext";
import type { SearchResult } from "@/components/SearchInput/SearchInput.interface";
import type { SimulationFormData } from "./StockSimMain.interface";
import styles from "./style";

const StockSimMain = () => {
  const [enableQuery, setEnableQuery] = useState(false);

  const { dispatch } = useStockSimStates();

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SimulationFormData>({
    defaultValues: {
      stockSymbol: "",
      simulationType: "",
    },
  });

  const watchedValues = watch();

  const { data: availableSimulations } = useAvailableSimulations();
  const { data: simulationResult, isLoading, refetch } = useSpecificSimulation(
    {
      stockSymbol: watchedValues.stockSymbol,
      simulation_type: watchedValues.simulationType,
    },
    enableQuery
  );

  const onSubmit = (data: SimulationFormData) => {
    if (data.stockSymbol && data.simulationType) {
      setEnableQuery(true);
      setTimeout(() => refetch(), 0);
      dispatch({ type: "SET_SIM_RESULT", payload: simulationResult });
      dispatch({ type: "SET_SELECTED_QUERY", payload: data.stockSymbol });
      dispatch({ type: "SET_SELECTED_SIM_TYPE", payload: data.simulationType });
    }
  };

  const handleResultSelect = (result: SearchResult) => {
    setValue("stockSymbol", result.sub_symbol || result.symbol);
    setEnableQuery(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
        <Controller
          name="stockSymbol"
          control={control}
          rules={{ required: "Please select a stock" }}
          render={() => <SearchInput onResultSelect={handleResultSelect} />}
        />

        <Select
          {...register("simulationType", {
            required: "Please select a simulation type",
            onChange: () => setEnableQuery(false),
          })}
          style={{
            borderRadius: "10px",
            border: `1px solid ${errors.simulationType ? "#f44336" : "#ccc"}`,
            minWidth: "200px",
          }}
          size="small"
        >
          {availableSimulations?.simulation_types?.map((simType) => (
            <MenuItem key={simType} value={simType}>
              {simType}
            </MenuItem>
          ))}
        </Select>

        <Button
          type="submit"
          disabled={isLoading}
          style={styles.submitBtn as any}
        >
          {isLoading ? "Generating..." : "Generate"}
        </Button>
      </form>

      {simulationResult && <StockSimResults simulationResult={simulationResult} selected={{
        stockSymbol: watchedValues.stockSymbol,
        simulationType: watchedValues.simulationType,
      }} />}
    </>
  );
};

export default StockSimMain;


