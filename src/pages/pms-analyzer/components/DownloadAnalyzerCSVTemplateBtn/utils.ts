import csvTemplateUrl from "@/utils/PortfoliocsvTemplate.csv?url";

export const handleAnalyzerDwnldTemplateCSV = () => {
  const link = document.createElement("a");
  link.href = csvTemplateUrl;
  link.download = "portfolio_template.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
