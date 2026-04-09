import { useState } from "react";
import "../styles/Profile.css";
import { Mail, Lock, Building } from "lucide-react";
import { ProfileSchema } from "../utils/validationSchemas";
import { showError, showSuccess } from "../utils/showToast";

function Profile() {

  const [formData, setFormData] = useState({
    businessName: "MarketAI Solutions",
    email: "admin@marketai.com",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await ProfileSchema.validate(
        { businessName: formData.businessName },
        { abortEarly: false }
      );

    } catch (validationError) {

      const errorMessage =
        validationError.errors[0] ||
        "Validation failed";

      showError(errorMessage);
      return;
    }

    // Simulate save
    showSuccess("Profile updated successfully");
  };

  return (

    <div className="profile-page">

      <h2 className="profile-title">
        Profile <span className="text-gradient">
          Settings
        </span>
      </h2>

      <div className="profile-container">

        {/* Profile Card */}
        <div className="profile-card">

          <form onSubmit={handleSubmit}>

            <div className="profile-field">
              <label>
                <Building size={16} />
                Business Name
              </label>

              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
              />

            </div>

            <div className="profile-field">

              <label>
                <Mail size={16} />
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

            </div>

            <div className="profile-field">

              <label>
                <Lock size={16} />
                New Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter new password"
                value={formData.password}
                onChange={handleChange}
              />

            </div>

            <button
              type="submit"
              className="profile-save-btn"
            >
              Save Changes
            </button>

          </form>

        </div>   {/* ✅ FIXED: profile-card closed */}

        {/* Account Info */}
        <div className="profile-info-card">

          <h3>Account Overview</h3>

          <div className="profile-info-item">
            <span>Plan</span>
            <strong>Pro Plan</strong>
          </div>

          <div className="profile-info-item">
            <span>Member Since</span>
            <strong>January 2026</strong>
          </div>

          <div className="profile-info-item">
            <span>Total Campaigns</span>
            <strong>12</strong>
          </div>

        </div>

      </div>

    </div>

  );
}

export default Profile;



// import { useState } from "react";
// import "../styles/Profile.css";
// import { User, Mail, Lock, Building } from "lucide-react";
// import { ProfileSchema } from "../utils/validationSchemas";
// import { showError, showSuccess } from "../utils/showToast";

// function Profile() {
//   const [formData, setFormData] = useState({
//     businessName: "MarketAI Solutions",
//     email: "admin@marketai.com",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await ProfileSchema.validate({ businessName: formData.businessName }, { abortEarly: false });
//     } catch (validationError) {
//       const errorMessage = validationError.errors[0] || "Validation failed";
//       showError(errorMessage);
//       return;
//     }

//     // Simulate save
//     showSuccess("Profile updated successfully");
//   };

//   return (
//     <div className="profile-page">

//       <h2 className="profile-title">
//         Profile <span className="text-gradient">Settings</span>
//       </h2>

//       <div className="profile-container">

//         {/* Profile Card */}
//         <div className="profile-card">

//           <form onSubmit={handleSubmit}>

//           <div className="profile-field">
//             <label><Building size={16} /> Business Name</label>
//             <input
//               type="text"
//               name="businessName"
//               value={formData.businessName}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="profile-field">
//             <label><Mail size={16} /> Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="profile-field">
//             <label><Lock size={16} /> New Password</label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter new password"
//               value={formData.password}
//               onChange={handleChange}
//             />
//           </div>

//           <button type="submit" className="profile-save-btn">
//             Save Changes
//           </button>

//         </form>

//         {/* Account Info */}
//         <div className="profile-info-card">

//           <h3>Account Overview</h3>

//           <div className="profile-info-item">
//             <span>Plan</span>
//             <strong>Pro Plan</strong>
//           </div>

//           <div className="profile-info-item">
//             <span>Member Since</span>
//             <strong>January 2026</strong>
//           </div>

//           <div className="profile-info-item">
//             <span>Total Campaigns</span>
//             <strong>12</strong>
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default Profile;