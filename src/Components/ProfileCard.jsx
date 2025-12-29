import './ProfileCard.css';
import ProfileImg from '../assets/react.svg';

function ProfileCard()
{
    return(
        <div className = "profile-card">
            <img src = {ProfileImg} alt = "profile" className = "profile-img" />
            <h2>Bushra Memon</h2>
            <p>Frontend Developer</p>
        </div>

    );
}
export default ProfileCard;