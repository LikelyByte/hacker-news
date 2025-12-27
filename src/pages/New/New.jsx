import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadNewStories } from "../../features/stories/storiesSlice";
import StoryCard from "../../components/StoryCard/StoryCard";

const New = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => ({
    items: state.stories.new.items,
    loading: state.stories.new.loading,
    error: state.stories.new.error,
  }));

  useEffect(() => {
    dispatch(loadNewStories());
  }, [dispatch]);

  if (loading) return <div> Loading new stories...</div>;
  if (error) return <div> Error: {error}</div>;

  return (
    <div className="new">
      <h1>New Stories</h1>
      <div className="stories-list">
       {items.map((story) => (
        <StoryCard key={story.id} story={story} />
       ))}
       </div>
    </div>
  );
};

export default New;
