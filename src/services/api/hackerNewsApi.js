/**
 * Hacker News API Service
 */

const BASE_URL = "https://hacker-news.firebaseio.com/v0";

// Fetch individual story
const fetchStoryById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/item/${id}.json`);
    if (!response.ok) throw new Error(`Failed to fetch story ${id}`);
    return await response.json();
  } catch (error) {
    console.error(`Error fetching story ${id}:`, error);
    return {
      id,
      title: `Story ${id} (Failed to load)`,
      by: 'unknown',
      score: 0,
      descendants: 0,
      time: Date.now() / 1000,
    };
  }
};

// Fetch story IDs by type
const fetchStoryIdsByType = async (type = 'top') => {
  try {
    const response = await fetch(`${BASE_URL}/${type}stories.json`);
    if (!response.ok) throw new Error(`Failed to fetch ${type} story IDs`);
    const storyIds = await response.json();
    return storyIds.slice(0, 10); // First 10 only
  } catch (error) {
    console.error(`Error fetching ${type} story IDs:`, error);
    throw error;
  }
};

// Fetch stories by type
const fetchStoriesByType = async (type = 'top') => {
  try {
    const storyIds = await fetchStoryIdsByType(type);
    const storyPromises = storyIds.map(id => fetchStoryById(id));
    const stories = await Promise.all(storyPromises);
    return stories;
  } catch (error) {
    console.error(`Error fetching ${type} stories:`, error);
    throw error;
  }
};

// Export specific functions
export const fetchTopStories = () => fetchStoriesByType('top');
export const fetchNewStories = () => fetchStoriesByType('new');
export const fetchBestStories = () => fetchStoriesByType('best');