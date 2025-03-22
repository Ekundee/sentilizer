import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';

export class FileUtil {
    static downloadExcel = (data: Array<Array<string| number>>, fileName: string) => {
        // Create a new worksheet
        const worksheet = XLSX.utils.aoa_to_sheet(data);

        // Create a new workbook and append the sheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Transposed Data");

        // Write workbook and convert to a Blob
        const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array",
        });
        const blob = new Blob([excelBuffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });

        // Trigger file download
        saveAs(blob, `${fileName}`);
    };
}
