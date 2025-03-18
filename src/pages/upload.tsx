import React, { useState } from "react";
import * as XLSX from "xlsx";

const ExcelUploader = () => {
    const [columns, setColumns] = useState([]);

    const handleFileUpload = (event: any) => {
        const file = event.target.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onload = (e: any) => {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: "array" });

                // Get first sheet name
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];

                // Convert sheet to JSON to extract headers
                const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
                console.log(jsonData);
                
                if (jsonData.length > 0) {
                    setColumns(jsonData[0]); // First row contains headers
                }
            };

            reader.readAsArrayBuffer(file);
        }
    };

    return (
        <div>
            <input
                type="file"
                accept=".xlsx, .xls, .csv"
                onChange={handleFileUpload}
            />
            {columns.length > 0 && (
                <div>
                    <h3>Column Names:</h3>
                    <ul>
                        {columns.map((col, index) => (
                            <li key={index}>{col}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default ExcelUploader;
