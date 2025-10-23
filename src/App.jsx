import React, { useState, useEffect } from "react";

const csvToJson = (csv) => {
  const lines = csv.trim().split("\n");
  const headers = lines[0].split(",");
  return lines.slice(1).map(line => {
    const values = line.split(",");
    return headers.reduce((acc, header, i) => {
      acc[header.trim()] = values[i]?.trim();
      return acc;
    }, {});
  });
};

const CsvToJsonViewer = () => {
  const [jsonData, setJsonData] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("csvJsonData");
    if (saved) setJsonData(JSON.parse(saved));
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const json = csvToJson(event.target.result);
      setJsonData(json);
      localStorage.setItem("csvJsonData", JSON.stringify(json));
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-sky-300 via-blue-200 to-sky-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          CSV File Uploader & JSON Viewer
        </h1>

        <div className="flex justify-center mb-8">
          <label className="cursor-pointer bg-blue-600 text-white font-semibold px-6 py-3 rounded-md shadow hover:bg-blue-700 transition">
            Select CSV to Upload
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {jsonData.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-blue-100">
                <tr>
                  {Object.keys(jsonData[0]).map((header) => (
                    <th
                      key={header}
                      className="px-6 py-3 text-left text-sm font-bold text-blue-800 uppercase tracking-wide"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {jsonData.map((row, i) => (
                  <tr
                    key={i}
                    className={i % 2 === 0 ? undefined : "bg-sky-50"}
                  >
                    {Object.values(row).map((val, idx) => (
                      <td
                        key={idx}
                        className="px-6 py-3 text-sm text-blue-900"
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-blue-600 text-lg">
            Please upload a CSV file to see its contents displayed here.
          </p>
        )}
      </div>
    </div>
  );
};

export default CsvToJsonViewer;
