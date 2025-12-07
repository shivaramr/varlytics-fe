import { ToastUtils } from "@/hooks/useToast";
import httpClient from "@/constants/httpClient";
import type {
  PortfolioAnalysisExample,
  PortfolioVarRequest,
  PortfolioVarResponse,
  PortfolioAnalyzeResponse,
} from "./pms.interface";

export async function getSamplePortfolio() {
  try {
    const result = await httpClient<PortfolioAnalysisExample>(
      "/portfolio/example"
    );

    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to fetch available simulations";
    ToastUtils.error(errorMessage);
    console.error({ error });
    throw error;
  }
}

export async function postPortfolioVar(body: PortfolioVarRequest) {
  try {
    ToastUtils.info("Calculating Portfolio VaR...");

    const result = await httpClient<PortfolioVarResponse, PortfolioVarRequest>(
      "/portfolio/var",
      {
        method: "POST",
        body,
      }
    );

    ToastUtils.success("Portfolio VaR calculated successfully!");

    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to calculate portfolio VaR";
    ToastUtils.error(errorMessage);
    console.error("postPortfolioVar error:", error);
    throw error;
  }
}

export async function postPortfolioAnalyze(body: PortfolioVarRequest) {
  try {
    ToastUtils.info("Analyzing Portfolio...");

    const result = await httpClient<
      PortfolioAnalyzeResponse,
      PortfolioVarRequest
    >("/portfolio/analyze", {
      method: "POST",
      body,
    });

    ToastUtils.success("Analyzed Portfolio successfully!");
    
    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to analyze portfolio";
    ToastUtils.error(errorMessage);
    console.error("postPortfolioAnalyze error:", error);
    throw error;
  }
}
