import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { ToastUtils } from "@/hooks";
import type { PortfolioAnalyzeResponse } from "@/api/pms/pms.interface";

export const downloadAnalyzedPortfolioReport = (
  varData: PortfolioAnalyzeResponse | undefined
) => {
  if (!varData || !varData.portfolio_analysis) {
    ToastUtils.error("No analysis data available to download");
    return;
  }

  // Helper function to format currency for PDF (avoiding special characters and locale issues)
  const formatCurrency = (value: number): string => {
    const absValue = Math.abs(value);
    const formatted = absValue.toFixed(2);
    const parts = formatted.split(".");
    const integerPart = parts[0];
    const decimalPart = parts[1];

    // Add Indian-style comma separators
    let lastThree = integerPart.substring(integerPart.length - 3);
    const otherNumbers = integerPart.substring(0, integerPart.length - 3);
    if (otherNumbers !== "") {
      lastThree = "," + lastThree;
    }
    const formattedInteger =
      otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;

    return `Rs. ${formattedInteger}.${decimalPart}`;
  };

  try {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;

    // Title
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Portfolio VaR Analysis Report", pageWidth / 2, yPosition, {
      align: "center",
    });
    yPosition += 10;

    // Date
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Generated on: ${new Date().toLocaleString()}`,
      pageWidth / 2,
      yPosition,
      { align: "center" }
    );
    yPosition += 15;

    // Portfolio Overview Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(25, 118, 210);
    doc.text("Portfolio Overview", 14, yPosition);
    yPosition += 7;

    autoTable(doc, {
      startY: yPosition,
      head: [["Metric", "Value"]],
      body: [
        ["Total Value", formatCurrency(varData.portfolio_analysis.total_value)],
        [
          "Number of Holdings",
          Object.keys(
            varData.portfolio_analysis.portfolio_composition
          ).length.toString(),
        ],
        [
          "Forecast Horizon",
          `${varData.portfolio_analysis.forecast_horizon_days} days`,
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: [25, 118, 210] },
      margin: { left: 14, right: 14 },
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    // Risk Metrics Section
    if (yPosition > pageHeight - 60) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(25, 118, 210);
    doc.text("Risk Metrics", 14, yPosition);
    yPosition += 7;

    autoTable(doc, {
      startY: yPosition,
      head: [["Metric", "Value"]],
      body: [
        [
          "Expected Return",
          `${(varData.portfolio_analysis.expected_return * 100).toFixed(2)}%`,
        ],
        [
          "Portfolio Volatility",
          `${(varData.portfolio_analysis.portfolio_volatility * 100).toFixed(
            2
          )}%`,
        ],
        ["Sharpe Ratio", varData.portfolio_analysis.sharpe_ratio.toFixed(4)],
        [
          "Portfolio Beta",
          varData.portfolio_analysis.portfolio_beta.toFixed(4),
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: [25, 118, 210] },
      margin: { left: 14, right: 14 },
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    // VaR Analysis Section
    if (yPosition > pageHeight - 80) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(25, 118, 210);
    doc.text(
      `Value at Risk (VaR) - ${(
        varData.portfolio_analysis.confidence_level * 100
      ).toFixed(1)}% Confidence`,
      14,
      yPosition
    );
    yPosition += 7;

    autoTable(doc, {
      startY: yPosition,
      head: [["VaR Method", "Value"]],
      body: [
        [
          "Variance-Covariance VaR",
          formatCurrency(varData.portfolio_analysis.VaR.variance_covariance),
        ],
        [
          "Historical VaR",
          formatCurrency(varData.portfolio_analysis.VaR.historical),
        ],
        [
          "Monte Carlo VaR",
          formatCurrency(varData.portfolio_analysis.VaR.monte_carlo),
        ],
        [
          "Expected Shortfall (CVaR)",
          formatCurrency(varData.portfolio_analysis.VaR.expected_shortfall),
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: [211, 47, 47] },
      margin: { left: 14, right: 14 },
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    // Movement Probabilities Section
    if (yPosition > pageHeight - 60) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(25, 118, 210);
    doc.text("Movement Probabilities", 14, yPosition);
    yPosition += 7;

    autoTable(doc, {
      startY: yPosition,
      head: [["Metric", "Value"]],
      body: [
        [
          "Probability Up",
          `${(varData.portfolio_analysis.probability_up * 100).toFixed(2)}%`,
        ],
        [
          "Probability Down",
          `${(varData.portfolio_analysis.probability_down * 100).toFixed(2)}%`,
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: [25, 118, 210] },
      margin: { left: 14, right: 14 },
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    // Expected Movements Section
    if (yPosition > pageHeight - 60) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(25, 118, 210);
    doc.text("Expected Movements", 14, yPosition);
    yPosition += 7;

    autoTable(doc, {
      startY: yPosition,
      head: [["Metric", "Value"]],
      body: [
        [
          "Expected Upside",
          formatCurrency(varData.portfolio_analysis.expected_upside),
        ],
        [
          "Expected Downside",
          formatCurrency(varData.portfolio_analysis.expected_downside),
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: [25, 118, 210] },
      margin: { left: 14, right: 14 },
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    // Stress Test Scenarios Section
    if (yPosition > pageHeight - 70) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(25, 118, 210);
    doc.text("Stress Test Scenarios", 14, yPosition);
    yPosition += 7;

    autoTable(doc, {
      startY: yPosition,
      head: [["Scenario", "Portfolio Value"]],
      body: [
        [
          "Market Crash (-20%)",
          formatCurrency(
            varData.portfolio_analysis.stress_test.market_crash_20
          ),
        ],
        [
          "Market Crash (-30%)",
          formatCurrency(
            varData.portfolio_analysis.stress_test.market_crash_30
          ),
        ],
        [
          "Market Boom (+20%)",
          formatCurrency(varData.portfolio_analysis.stress_test.market_boom_20),
        ],
        [
          "Market Boom (+30%)",
          formatCurrency(varData.portfolio_analysis.stress_test.market_boom_30),
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: [25, 118, 210] },
      margin: { left: 14, right: 14 },
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    // Portfolio Composition Section
    if (yPosition > pageHeight - 40) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(25, 118, 210);
    doc.text("Portfolio Composition", 14, yPosition);
    yPosition += 7;

    const compositionData = Object.entries(
      varData.portfolio_analysis.portfolio_composition
    ).map(([symbol, data]) => [
      symbol,
      data.quantity.toString(),
      formatCurrency(data.current_price),
      formatCurrency(data.value),
      `${(data.weight * 100).toFixed(2)}%`,
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [["Symbol", "Quantity", "Current Price", "Value", "Weight"]],
      body: compositionData,
      theme: "striped",
      headStyles: { fillColor: [25, 118, 210] },
      margin: { left: 14, right: 14 },
    });

    // Save the PDF
    const fileName = `Portfolio_VaR_Analysis_${
      new Date().toISOString().split("T")[0]
    }.pdf`;
    doc.save(fileName);
    ToastUtils.success("PDF report downloaded successfully!");
  } catch (error) {
    console.error("Error generating PDF:", error);
    ToastUtils.error("Failed to generate PDF report");
  }
};
