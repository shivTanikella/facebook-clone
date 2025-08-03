import React, {useState} from 'react'
import './MessageSender.css'
import Avatar from '@mui/material/Avatar';
import VideocamIcon from '@mui/icons-material/Videocam';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import InsertEmoticonIcon from '@mui/icons-material/InsertEmoticon';
import {useStateValue} from "./StateProvider.js"
import {db} from "./firebase"
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';


function MessageSender() {
    const [{user}, dispatch]=useStateValue()
    const[input,setInput]=useState("");
    const[imageURL,setImageURL]=useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();

        addDoc(collection(db, "posts"), {
        message: input,
        timestamp: serverTimestamp(),
        profilePic: user.photoURL,
        username: user.displayName,
        image: imageURL,
      });
      setInput("");
      setImageURL("");
    };

  return (
    <div className="messageSender">
        <div className="messageSender_top">
            <Avatar src={user.photoURL}/>
            <form>
                <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="messageSender_input" placeholder={`What's on your mind, ${user.displayName}?`}/>
                <input 
                    value={imageURL}
                    onChange={(e) => setImageURL(e.target.value)}
                    placeholder="image URL (Optional)"/>
                <button onClick={handleSubmit} type="Submit">
                    Hidden submit
                </button>
            </form>
        </div>

        <div className="messageSender_bottom">
            <div className="messageSender_option">
                <VideocamIcon style={{color:"red"}}/>
                <h3>Live Video</h3>
            </div>

            <div className="messageSender_option">
                <PhotoLibraryIcon style={{color:"green"}}/>
                <h3>Photo/Video</h3>
            </div>

            <div className="messageSender_option">
                <InsertEmoticonIcon style={{color:"orange"}}/>
                <h3>Feeling/Activity</h3>
            </div>

        </div>
    </div>
  )
}

export default MessageSender