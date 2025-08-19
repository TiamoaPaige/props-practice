// ProfileCard should accept the profile data as props
function ProfileCard({name,image,bio}){
return(
  <div className="card">
    {/* //Render a card that shows the image, name, and bio */}

<img src={image} alt={name} />
<h3>{name}</h3>
<p>{bio}</p>
  </div>
);
}
export default ProfileCard;
