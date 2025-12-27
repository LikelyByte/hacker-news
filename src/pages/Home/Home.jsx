import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadTopStories } from "../../features/stories/storiesSlice";
import StoryCard from "../../components/StoryCard/StoryCard";

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => ({
    items: state.stories.top.items,
    loading: state.stories.top.loading,
    error: state.stories.top.error,
  }));

  useEffect(() => {
    dispatch(loadTopStories());
  }, [dispatch]);

  if (loading) return <div>Loading top stories...</div>;
  if (error) return <div>Error: {error} </div>;

  return (
    <div className="home">
      <h1>Top Stories</h1>
      <div className="stories-list">
        {items.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
};

export default Home;
