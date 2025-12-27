import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadTopStories } from "../../features/stories/storiesSlice";
import "./StoryCard.css"

const StoryCard = ({ story }) => {
  //recieve single story as prop and format it
  const { id, title, by, score, descendants, url } = story;
  return (
    <div className="story-card">
      <h3>{title}</h3>
      <p>
        By: {by} | Points: {score} | Comments: {descendants || 0}
      </p>
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          Read story
        </a>
      )}
    </div>
  );
};

export default StoryCard;
