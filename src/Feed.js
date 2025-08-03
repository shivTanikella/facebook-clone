import React, {useState, useEffect} from 'react'
import './Feed.css'
import StoryReel from "./StoryReel.js"
import MessageSender from './MessageSender.js'
import Post from './Post.js'
import { db } from "./firebase"
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const Feed = () => {
    const [posts, setPosts]=useState([]);

    useEffect(() => {
    const postsRef = collection(db, 'posts');
    const q = query(postsRef, orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setPosts(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            data: doc.data(),
          }))
        );
        return () => unsubscribe();
      })},[]);

  return (
    <div className="feed">
        <StoryReel />
        <MessageSender />
        {posts.map((post) => 
            <Post 
                key={post.id}
                profilePic={post.data.profilePic}
                message={post.data.message}
                timestamp={post.data.timestamp}
                username={post.data.username}
                image={post.data.image}
            />
        )} 
    </div>
  )
}

export default Feed