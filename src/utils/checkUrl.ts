const checkUrl = (url: string | null): string | null => {
    if (!url) return null;
    try {
        new URL(url);
        return url;
    } catch {
        return null;
    }
};

export default checkUrl;
