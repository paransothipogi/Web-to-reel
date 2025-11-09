// Replace this with your real backend call later
export const fetchStoryboard = async (url) => {
  // MOCK DATA: Replace with fetch(`/api/get-storyboard?url=${url}`)...
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        title: "Your Reel Draft",
        slides: [
          {
            id: 1,
            type: "image",
            src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=cover&w=400&q=80",
            caption: "Stunning visuals auto-extracted",
          },
          {
            id: 2,
            type: "text",
            caption: "Website Headline: Your Big News!",
          },
          {
            id: 3,
            type: "image",
            src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=cover&w=400&q=80",
            caption: "Another great asset detected",
          },
        ],
      });
    }, 1000);
  });
};
