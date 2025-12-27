import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import { loadBestStories } from "../../components/StoryCard/storySlice";
import StoryCard from "../../components/StoryCard/StoryCard";

const Best = () => {
  const dispatch = useDispatch();
  const {items, loading, error} = useSelector((state) => ({
    items: state.stories.best.items,
    loading: state.stories.best.loading,
    error: state.stories.best.error,
  }));

  useEffect(() => {
    dispatch(loadBestStories());
  }, [dispatch]);

  if(loading) return <div>Loading best stories...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <div className="best">
      <h1>Best Stories</h1>
      <div className="stories-list">
        {items.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  )
}

export default Best