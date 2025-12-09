// "use client";
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchProfile, updateProfile } from "../redux/slices/profileSlice";

// function Profile() {
//   const dispatch = useDispatch();
//   const { data: profileData, loading } = useSelector((state) => state.profile);

//   const [editMode, setEditMode] = useState(false);
//   const [editProfile, setEditProfile] = useState({
//     name: "",
//     age: "",
//     location: "",
//   });

//   useEffect(() => {
//     dispatch(fetchProfile());
//   }, [dispatch]);

//   useEffect(() => {
//     if (profileData) {
//       setEditProfile({
//         name: profileData.basicInfo?.name || "",
//         age: profileData.basicInfo?.age || "",
//         location: profileData.basicInfo?.location || "",
//       });
//     }
//   }, [profileData]);

//   const handleChange = (e) => {
//     setEditProfile({
//       ...editProfile,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleUpdate = () => {
//     dispatch(updateProfile(editProfile)).then(() => {
//       setEditMode(false);
//       dispatch(fetchProfile());
//     });
//   };

//   if (loading) return <h3>Loading...</h3>;
//   if (!profileData) return <h3>No Profile Found</h3>;

//   return (
//     <div>
//       <h1>Profile</h1>

//       <p><strong>Username:</strong> {profileData.username}</p>

//       {!editMode ? (
//         <>
//           <p><strong>Name:</strong> {profileData.basicInfo?.name}</p>
//           <p><strong>Age:</strong> {profileData.basicInfo?.age}</p>
//           <p><strong>Location:</strong> {profileData.basicInfo?.location}</p>

//           <button className="btn btn-primary" onClick={() => setEditMode(true)}>
//             Edit Profile
//           </button>
//         </>
//       ) : (
//         <>
//           <input
//             className="form-control mb-2"
//             name="name"
//             value={editProfile.name}
//             onChange={handleChange}
//           />
//           <input
//             className="form-control mb-2"
//             name="age"
//             value={editProfile.age}
//             onChange={handleChange}
//           />
//           <input
//             className="form-control mb-2"
//             name="location"
//             value={editProfile.location}
//             onChange={handleChange}
//           />

//           <button className="btn btn-success" onClick={handleUpdate}>
//             Save
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

// export default Profile;


// // [UI Component]
// //       |
// //       | dispatch(fetchProfile())
// //       v
// // [Thunk calls API]
// //       |
// //       | success/failure
// //       v
// // [Reducer updates store]
// //       |
// //       | useSelector()
// //       v
// // [UI shows latest data]

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile, updateProfile } from "../redux/actions/profileActions";

const Profile = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.profile);

  const [editMode, setEditMode] = useState(false);
  const [editProfile, setEditProfile] = useState({
    name: "",
    age: "",
    location: "",
  });

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  const handleChange = (e) => {
    setEditProfile({ ...editProfile, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    dispatch(updateProfile(editProfile));
    setEditMode(false);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-danger">{error}</p>;
  if (!data) return <p>No profile found</p>;

  return (
    <div className="container mt-4">
      <h2>Profile Page</h2>

      <p><strong>Username:</strong> {data.username}</p>

      {!editMode ? (
        <>
          <p><strong>Name:</strong> {data.basicInfo?.name}</p>
          <p><strong>Age:</strong> {data.basicInfo?.age}</p>
          <p><strong>Location:</strong> {data.basicInfo?.location}</p>
          <button className="btn btn-primary" onClick={() => setEditMode(true)}>
            Edit Profile
          </button>
        </>
      ) : (
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={editProfile.name}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={editProfile.age}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={editProfile.location}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <button className="btn btn-success" type="submit">
            Save Changes
          </button>
        </form>
      )}

    </div>
  );
};

export default Profile;
