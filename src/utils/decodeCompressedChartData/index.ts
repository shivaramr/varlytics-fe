import { inflate } from "pako";

export function decodeCompressedChartData(compressedBase64: string) {
  const binaryString = atob(compressedBase64); // base64 decode
  const charData = binaryString.split("").map((x) => x.charCodeAt(0));
  const binData = new Uint8Array(charData);
  const decompressed = inflate(binData, { to: "string" }); // gzip decompress
  return JSON.parse(decompressed);
}
