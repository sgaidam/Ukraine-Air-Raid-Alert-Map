declare module "@/data/ukraine-map-data.js" {
  const mapData: {
    label: string;
    viewBox: string;
    locations: Array<{ name: string; id: string; path: string }>;
  };
  export default mapData;
}
