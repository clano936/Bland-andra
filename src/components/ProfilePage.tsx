import { useNavigate } from "react-router";



function ProfilePage () {
  const navigate = useNavigate();
  function onBack() {
    void navigate('/');
  } 
  return (
    <div>
      <button
       onClick={onBack}
        >
        back 
      </button>
      <h1>Min profil</h1>
      <p>Under konstruktion!</p>
    </div>
  );
}

export default ProfilePage;
