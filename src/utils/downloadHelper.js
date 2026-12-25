export async function downloadClipVideo(videoUrl, clipTitle, resolution = "1080p") {
  const sanitizedTitle = (clipTitle || "ClipPulse_Highlight")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .substring(0, 40);
  const filename = `${sanitizedTitle}_${resolution}.mp4`;

  try {
    const response = await fetch(videoUrl);
    if (!response.ok) throw new Error("Network response error");
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    }, 1000);
    return true;
  } catch (err) {
    const fallbackLink = document.createElement("a");
    fallbackLink.href = videoUrl;
    fallbackLink.download = filename;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
    return true;
  }
}
