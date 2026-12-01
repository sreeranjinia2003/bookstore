
import React, { useEffect, useState } from 'react';
import AdminHeader from '../components/AdminHeader';
import SideBar from '../components/SideBar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import axiosInstance from '../../api/axiosInstances';
import { userUpdateAPI } from '../../api/allApi';

function Settings() {

  const [userDetails, setUserDetails] = useState({
    id: "",
    username: "",
    password: "",
    cpassword: "",
    bio: "",
    picture: ""
  });

  const [existingDp, setExistingDp] = useState("");
  const [preview, setPreview] = useState("");
  const [pswdMatch, setPswdMatch] = useState(true);
  const [imgFile, setImgFile] = useState(true);
 

  // Get admin details from sessionStorage
  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"));

      setUserDetails({
        id: user._id,
        username: user.username,
        password: "",
        cpassword: "",
        bio: user.bio || "",
        picture: ""
      });

      setExistingDp(user.picture || "");
    }
  }, []);

  // Image upload
  const handleFileUpload = (e) => {
    const imageFile = e.target.files[0];

    if (imageFile && imageFile.type.startsWith("image/")) {
      setUserDetails({ ...userDetails, picture: imageFile });
      setPreview(URL.createObjectURL(imageFile));
      setImgFile(true);
    }
    else {
      setImgFile(false);
    }
  };

  // Check password
  const checkPswdMatch = (data) => {
    setUserDetails({ ...userDetails, cpassword: data });

    setPswdMatch(userDetails.password === data);
  };

  // Reset form
  const resetProfileForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"));

    setUserDetails({
      id: user._id,
      username: user.username,
      password: "",
      cpassword: "",
      bio: user.bio || "",
      picture: ""
    });

    setExistingDp(user.picture || "");
    setPreview("");
    setPswdMatch(true);
    setImgFile(true);
  };

  // Update admin profile
  const handleUpdate = async () => {

    const { id, username, password, cpassword, bio, picture } = userDetails;

    if (!username) {
      toast.warning("Username required");
      return;
    }

    if (password && password !== cpassword) {
      toast.warning("Password and confirm password must be same");
      return;
    }

    const reqBody = new FormData();

    reqBody.append("username", username);
    reqBody.append("bio", bio);

    if (password) {
      reqBody.append("password", password);
    }

    if (preview) {
      reqBody.append("picture", picture);
    }
    else {
      reqBody.append("picture", existingDp);
    }

    try {
      const res = await userUpdateAPI(id, reqBody);

      console.log(res);

      if (res.status === 200) {

        const updatedUser = res.data.data || res.data;

        // Update sessionStorage
        sessionStorage.setItem("user", JSON.stringify(updatedUser));
        
        // Update profile picture
        setExistingDp(updatedUser.picture || "");
        setPreview("");

        // Notify AdminHeader
        window.dispatchEvent(new Event("userUpdated"));

        toast.success("Admin profile updated successfully");
      }
    }
    catch (error) {
      console.log(error);
      toast.error(error.response?.data || "Profile update failed");
    }
  };

  return (
    <>
      <AdminHeader />

      <div className="grid grid-cols-1 md:grid-cols-4 min-h-screen">

        {/* Sidebar */}
        <div className="col-span-1">
          <SideBar />
        </div>

        {/* Middle Content */}
        <div className="col-span-2 px-4 py-5">

          <h1 className="text-2xl font-bold text-center mb-6">
            Admin Settings
          </h1>

          <p className="leading-7 text-gray-600">
            Manage your administrator profile here. You can update your
            profile picture, username, bio and password.
          </p>

        </div>

        {/* Admin Edit Profile */}
        <div className="col-span-1 p-4">

          <div className="bg-blue-100 rounded-xl shadow-lg p-5 my-5">

            <h2 className="text-xl font-bold text-center mb-5">
              Edit Admin Profile
            </h2>

            <div className="flex flex-col items-center">

              {/* Profile Picture */}
              <label htmlFor="adminPic" className="cursor-pointer relative">

                <img
                  src={
                    preview
                      ? preview
                      : existingDp === ""
                        ? "https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png"
                        : existingDp.startsWith("https://lh3.googleusercontent.com")
                          ? existingDp
                          : `${axiosInstance.defaults.baseURL}uploads/${existingDp}`
                  }
                  alt="Admin"
                  className="w-24 h-24 rounded-full object-cover"
                />

                <FontAwesomeIcon
                  icon={faPen}
                  className="absolute bottom-0 right-0 bg-yellow-500 p-2 rounded-full text-white"
                />

              </label>

              <input
                type="file"
                id="adminPic"
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
              />

              {!imgFile &&
                <p className="text-red-600 text-sm mt-2">
                  Only image files are allowed
                </p>
              }

              {/* Username */}
              <input
                value={userDetails.username}
                onChange={(e) => setUserDetails({
                  ...userDetails,
                  username: e.target.value
                })}
                type="text"
                placeholder="Username"
                className="w-full p-2 mt-5 rounded border bg-white"
              />

              {/* Bio */}
              <textarea
                value={userDetails.bio}
                onChange={(e) => setUserDetails({
                  ...userDetails,
                  bio: e.target.value
                })}
                placeholder="Bio"
                className="w-full p-2 mt-3 rounded border bg-white"
              />

              {/* New Password */}
              <input
                value={userDetails.password}
                onChange={(e) => {
                  const password = e.target.value;

                  setUserDetails({
                    ...userDetails,
                    password
                  });

                  setPswdMatch(
                    password === userDetails.cpassword ||
                    userDetails.cpassword === ""
                  );
                }}
                type="password"
                placeholder="New password"
                className="w-full p-2 mt-3 rounded border bg-white"
              />

              {/* Confirm Password */}
              <input
                value={userDetails.cpassword}
                onChange={(e) => checkPswdMatch(e.target.value)}
                type="password"
                placeholder="Confirm password"
                className="w-full p-2 mt-3 rounded border bg-white"
              />

              {!pswdMatch &&
                <p className="text-red-600 text-sm mt-2">
                  Password and confirm password must be same
                </p>
              }

              {/* Buttons */}
              <div className="flex gap-3 w-full mt-5">

                <button
                  type="button"
                  onClick={resetProfileForm}
                  className="w-1/2 bg-yellow-500 text-white py-2 rounded"
                >
                  RESET
                </button>

                <button
                  type="button"
                  onClick={handleUpdate}
                  className="w-1/2 bg-green-600 text-white py-2 rounded"
                >
                  UPDATE
                </button>

              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Settings;
