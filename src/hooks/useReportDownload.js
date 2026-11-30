import {useState} from "react";
import {downloadSalaryReportFile} from "../services/api";

// Downloads a salary report as PDF; downloadingId is the report being loaded
const useReportDownload = () => {
    const [downloadingId, setDownloadingId] = useState(null);

    const download = async (reportId) => {
        setDownloadingId(reportId);
        try {
            await downloadSalaryReportFile(reportId);
        } catch (err) {
            console.error("Download failed:", err); // the error toast comes from the API layer
        } finally {
            setDownloadingId(null);
        }
    };

    return {downloadingId, download};
};

export default useReportDownload;
