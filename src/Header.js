import React from 'react'
import './Header.css'
import SearchIcon from '@mui/icons-material/Search';
import HomeIcon from '@mui/icons-material/Home';
import FlagIcon from '@mui/icons-material/Flag';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import StorefrontIcon from '@mui/icons-material/Storefront';
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';
import Avatar from '@mui/material/Avatar';
import { IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ForumIcon from '@mui/icons-material/Forum';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useStateValue } from "./StateProvider.js"

const Header = () => {
    const [{user}, dispatch]=useStateValue();

  return (
    <div className="header">
        <div className="header__left">
            <img 
                src="https://tse1.mm.bing.net/th/id/OIP.H-BQlWim3_zUDg9F5MOIswHaFC?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="facebook logo"/>
        </div>

        <div className="header__input">
            <SearchIcon/>
            <input placeholder="Search Facebook" type="text"/>
        </div>

         <div className="header__center">
            <div className="header__option
            header__option--active">
                <HomeIcon fontSize="large"/>
            </div>
            <div className="header__option">
                <FlagIcon fontSize="large"/>
            </div>
            <div className="header__option">
                <SubscriptionsIcon fontSize="large"/>
            </div>
            <div className="header__option">
                <StorefrontIcon fontSize="large"/>
            </div>
            <div className="header__option">
                <SupervisedUserCircleIcon fontSize="large"/>
            </div>
        </div>

        <div className="header__right">
            <div className="header__info">
                <Avatar src={user.photoURL}/>
                <h4>{user.displayName}</h4>
             </div>

                <IconButton>
                    <AddIcon/>
                </IconButton>
                <IconButton>
                    <ForumIcon/>
                </IconButton>
                <IconButton>
                    <NotificationsActiveIcon/>
                </IconButton>
                <IconButton>
                    <ExpandMoreIcon/>
                </IconButton>
        </div>
    </div>
  );
}

export default Header