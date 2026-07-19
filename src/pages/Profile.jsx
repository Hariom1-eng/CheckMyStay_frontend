import React, { useEffect, useState } from "react";
import { BadgeCheck, Upload } from "lucide-react"; // Added Upload icon
import { useUser } from "../contexts/UserContext";

export default function Profile() {
  const { user, setUser } = useUser();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    about: "",
    profileImage: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        about: user.about || user.bio || "",
        profileImage: user.profileImage || "",
      });
    }
  }, [user]);

  if (!user) {
    return (
      <h2 className="text-center mt-20 text-xl font-semibold text-slate-900">
        Loading profile...
      </h2>
    );
  }

  const startEditing = () => {
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    // Reset form data on cancel
    setFormData({
      name: user.name || "",
      email: user.email || "",
      about: user.about || user.bio || "",
      profileImage: user.profileImage || "",
    });
  };

  const saveProfile = () => {
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
      about: formData.about,
      profileImage: formData.profileImage,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditing(false);
    alert("Profile updated successfully");
  };

  // New function to handle file selection
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // This sets the profileImage to a base64 string
        setFormData({ ...formData, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="soft-card rounded-[24px] p-6 bg-white shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="flex flex-col items-center">
            {formData.profileImage || user.profileImage ? (
  <img
    src={formData.profileImage || user.profileImage}
    alt={user.name}
    className="h-28 w-28 rounded-full border-2 border-blue-200 shadow-md object-cover"
  />
) : (
  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-blue-200 bg-gradient-to-br from-blue-500 to-indigo-600 text-5xl font-bold text-white shadow-md">
    {(user.name || user.email || "U").charAt(0).toUpperCase()}
  </div>
)}

            {editing && (
              <div className="mt-4">
                <label className="cursor-pointer flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition">
                  <Upload className="h-4 w-4" />
                  Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              {editing ? (
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-2xl font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <h2 className="text-3xl font-semibold text-slate-900">{user.name}</h2>
              )}
              <BadgeCheck className="text-blue-600 h-6 w-6" />
            </div>

            <div className="mt-5">
              <h4 className="font-semibold text-slate-700 mb-2">About</h4>
              {editing ? (
                <textarea
                  rows="4"
                  value={formData.about}
                  onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-slate-600">{user.about || user.bio || "No bio added yet."}</p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              {!editing ? (
                <button
                  onClick={startEditing}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
                >
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={saveProfile}
                    className="rounded-xl bg-green-600 px-6 py-3 text-white font-medium hover:bg-green-700 transition"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="rounded-xl bg-slate-500 px-6 py-3 text-white font-medium hover:bg-slate-600 transition"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="soft-card rounded-[18px] p-6 bg-white shadow-sm border border-slate-100">
        <h3 className="text-xl font-semibold text-slate-900">Statistics</h3>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-slate-50 p-5 text-center">
            <div className="text-3xl font-bold text-slate-900">{user.ratings?.length ?? 0}</div>
            <div className="mt-2 text-xs uppercase tracking-wider text-slate-500">Reviews</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5 text-center">
            <div className="text-3xl font-bold text-slate-900">0</div>
            <div className="mt-2 text-xs uppercase tracking-wider text-slate-500">Favorites</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5 text-center">
            <div className="text-3xl font-bold text-slate-900">0</div>
            <div className="mt-2 text-xs uppercase tracking-wider text-slate-500">Trips</div>
          </div>
        </div>
      </div>
    </div>
  );
}