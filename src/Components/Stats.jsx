import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeFollowers, changeFollowing} from "../actions/userAction.js";

const Stats = () => {
    const {followers, following} = useSelector(state => state.stats);
    const {name} = useSelector(state => state.user);
    const dispatch = useDispatch();

    const clickFollowers = () => {
        dispatch(changeFollowers(1))
    }

    const rightUnFollowers = (e) => {
        e.preventDefault();
        dispatch(changeFollowers(-1));
    }
    const clickFollowing = () => {
        dispatch(changeFollowing(1));
    }
    const rightUnFollowing = (e) => {
        e.preventDefault();
        dispatch(changeFollowing(-1));
    }


    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={clickFollowers}
                    onContextMenu={rightUnFollowers}
                >Followers: {followers}</div>
                <div
                    onClick={clickFollowing}
                    onContextMenu={rightUnFollowing}
                >Following: {following}</div>

            </div>
        </div>
    );
};

export default Stats;