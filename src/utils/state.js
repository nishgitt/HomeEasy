import { DEFAULT_RAKHI_DATA } from '../data/rakhiData';

// Encode state into a URL-safe Base64 string for instant link sharing
export const encodeStateToUrl = (data) => {
  try {
    const jsonStr = JSON.stringify(data);
    const encoded = encodeURIComponent(btoa(unescape(encodeURIComponent(jsonStr))));
    const url = new URL(window.location.href);
    url.hash = `gift=${encoded}`;
    return url.toString();
  } catch (err) {
    console.error("Error encoding URL state:", err);
    return window.location.href;
  }
};

// Decode state from current URL hash
export const decodeStateFromUrl = () => {
  try {
    const hash = window.location.hash;
    if (!hash || !hash.includes('gift=')) {
      return DEFAULT_RAKHI_DATA;
    }
    const match = hash.match(/gift=([^&]+)/);
    if (!match || !match[1]) return DEFAULT_RAKHI_DATA;
    
    const encoded = decodeURIComponent(match[1]);
    const jsonStr = decodeURIComponent(escape(atob(encoded)));
    const parsed = JSON.parse(jsonStr);

    return {
      ...DEFAULT_RAKHI_DATA,
      ...parsed,
      vows: parsed.vows || DEFAULT_RAKHI_DATA.vows,
      memories: parsed.memories || DEFAULT_RAKHI_DATA.memories,
      quiz: parsed.quiz || DEFAULT_RAKHI_DATA.quiz,
    };
  } catch (err) {
    console.warn("Could not decode state from URL, using default:", err);
    return DEFAULT_RAKHI_DATA;
  }
};
