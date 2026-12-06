import { useCallback, useState } from "react";
import { personalInfo } from "../data/portfolioData";

/**
 * Checks if /resume.pdf exists in public/ before triggering a download so
 * visitors never receive a broken 404 or HTML fallback file.
 */
export function useResumeDownload() {
  const [statusMessage, setStatusMessage] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  const handleDownloadResume = useCallback(async () => {
    const { url, downloadFileName } = personalInfo.resume;
    setIsChecking(true);
    setStatusMessage("");

    try {
      const response = await fetch(url, { method: "HEAD" });
      const contentType = response.headers.get("content-type") || "";

      if (!response.ok || !contentType.toLowerCase().includes("pdf")) {
        setStatusMessage(
          "Resume PDF is not uploaded yet. Add your actual resume.pdf inside the public/ folder."
        );
        return;
      }

      const link = document.createElement("a");
      link.href = url;
      link.download = downloadFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setStatusMessage(
        "Unable to download resume right now. Ensure resume.pdf exists in public/."
      );
    } finally {
      setIsChecking(false);
    }
  }, []);

  const clearStatus = useCallback(() => setStatusMessage(""), []);

  return { handleDownloadResume, isChecking, statusMessage, clearStatus };
}
