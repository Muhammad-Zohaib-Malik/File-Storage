import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "@/features/auth/state/AuthContext";
import { updatePassword, updateUsername } from "@/features/user/api/userApi";
import { getCurrentSubscription, getAllSubscriptions, pauseSubscription, resumeSubscription, cancelSubscription } from "@/features/plans/api/subscriptionApi";
import { Camera, User, Mail, Shield, LogOut, Key, CreditCard, ArrowLeft } from "lucide-react";
import TwoFactorAuth from "@/features/auth/components/TwoFactorAuth";

const UserProfile = () => {
  const { user, loading: userLoading, logout, logoutAll, loadUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [subscription, setSubscription] = useState(null);
  const [allSubscriptions, setAllSubscriptions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setFullName(user.name || "");
    }
  }, [user]);

  const fetchSubscriptions = async () => {
    try {
      const [subData, allSubData] = await Promise.all([
        getCurrentSubscription(),
        getAllSubscriptions()
      ]);
      setSubscription(subData);
      setAllSubscriptions(allSubData || []);
    } catch (err) {
      console.error("Failed to load subscription data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!userLoading && user) {
      fetchSubscriptions();
    } else if (!userLoading && !user) {
      navigate("/login");
    }
  }, [userLoading, user, navigate]);

  const handleLogout = async () => {
    await logout();
  };

  const handleLogoutAll = async () => {
    await logoutAll();
  };

  const handleUpdateUsername = async () => {
    try {
      if (!fullName || fullName.length < 3) {
        toast.error("Name must be at least 3 characters long.");
        return;
      }
      await updateUsername(fullName);
      toast.success("Name updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to update name");
      console.error("Name update failed", err);
    }
  };

  const handleUpdatePassword = async () => {
    if (!newPassword || newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }
    try {
      await updatePassword(newPassword);
      toast.success("Password updated successfully!");
      setNewPassword("");
      setCurrentPassword("");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to update password");
      console.error("Password update failed", error);
    }
  }

  const handlePause = async () => {
    try {
      setLoading(true);
      await pauseSubscription();
      await fetchSubscriptions();
      await loadUser();
      toast.success("Subscription paused successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to pause subscription");
      setLoading(false);
    }
  };

  const handleResume = async () => {
    try {
      setLoading(true);
      await resumeSubscription();
      await fetchSubscriptions();
      await loadUser();
      toast.success("Subscription resumed successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resume subscription");
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel your subscription? Your storage will be reduced to 500 MB immediately.")) return;
    try {
      setLoading(true);
      await cancelSubscription();
      await fetchSubscriptions();
      await loadUser();
      toast.success("Subscription canceled successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel subscription");
      setLoading(false);
    }
  };

  if (loading || userLoading) {
    return (
      <div className="min-h-screen bg-[#f8fafd] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-200 border-t-[#0b57d0] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) return null;
  const isGoogleUser = user.createdWith === "google";
  const isGithubUser = user.createdWith === "github";

  const SectionHeader = ({ icon: Icon, title, iconColor }) => (
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
      <div className={`p-2 rounded-lg bg-gray-50 flex items-center justify-center shrink-0`}>
        <Icon size={20} className={iconColor || "text-[#0b57d0]"} strokeWidth={2} />
      </div>
      <h2 className="text-lg font-medium text-gray-900">{title}</h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafd] text-gray-900 font-sans pb-20 flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-[1400px] mx-auto w-full bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center shrink-0">
            {/* Google Drive like logo */}
            <svg width="40" height="40" viewBox="0 0 40 40">
              <path fill="#FFC107" d="M12.5 35L2 17h10.5l10.5 18z"/>
              <path fill="#1976D2" d="M27.5 35H6.5l10.5-18h21z"/>
              <path fill="#4CAF50" d="M27.5 35L38 17H17l10.5 18z"/>
            </svg>
          </div>
          <span className="text-xl font-medium tracking-tight text-gray-700">
            StoreMyFiles
          </span>
        </div>
        <div className="flex items-center gap-3">
           <button
             onClick={() => navigate("/")}
             className="text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors px-4 py-2 rounded-full flex items-center gap-2"
           >
             <ArrowLeft className="w-4 h-4" /> Back to Drive
           </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto w-full px-4 sm:px-8 mt-10 space-y-6">
        
        {/* Header card */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="relative group shrink-0">
            <img
              src={user.picture || `https://ui-avatars.com/api/?name=${user.name || "User"}&background=E3F2FD&color=0b57d0&size=200`}
              alt="Profile"
              className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border border-gray-200"
            />
            <button className="absolute bottom-0 right-0 bg-white text-gray-600 p-2.5 rounded-full border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors">
              <Camera size={18} strokeWidth={2} />
            </button>
          </div>

          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl font-normal text-gray-900 mb-2 break-words">
              {user.name || "User"}
            </h1>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-50 rounded-full border border-gray-200 text-gray-600 text-sm font-medium">
              <Mail size={16} className="shrink-0" />
              <span className="truncate max-w-[200px] md:max-w-full">{user.email}</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Personal Info */}
            <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 sm:p-8">
              <SectionHeader icon={User} title="Personal Details" />

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 text-gray-500 rounded-lg cursor-not-allowed"
                  />
                </div>
                <button
                  onClick={handleUpdateUsername}
                  className="mt-2 py-2.5 px-5 bg-white text-[#0b57d0] text-sm font-medium rounded-full border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>

            {/* Change or Set Password */}
            <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 sm:p-8">
              <SectionHeader icon={Key} title={(isGoogleUser || isGithubUser) ? "Set Password" : "Change Password"} iconColor="text-purple-600" />

              <div className="space-y-5">
                {(!isGoogleUser && !isGithubUser) && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="8+ Characters"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
                  />
                </div>
                <button
                  onClick={handleUpdatePassword}
                  className="mt-2 py-2.5 px-5 bg-white text-[#0b57d0] text-sm font-medium rounded-full border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  {(isGoogleUser || isGithubUser) ? "Save Password" : "Update Password"}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Connected Accounts */}
            {(isGoogleUser || isGithubUser) && (
              <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 sm:p-8">
                <SectionHeader icon={Shield} title="Connected Accounts" iconColor="text-green-600" />

                <div className="space-y-3">
                  {isGoogleUser && (
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex items-center gap-4 min-w-0 pr-2">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 border border-gray-200 shadow-sm">
                          <svg className="h-5 w-5" viewBox="0 0 533.5 544.3">
                            <path fill="#4285F4" d="M533.5 278.4c0-17.6-1.5-34.5-4.3-50.9H272v95.7h146.9c-6.3 33.6-25.2 62-53.9 81.1v67.1h87.1c50.9-46.9 80.4-115.9 80.4-193z" />
                            <path fill="#34A853" d="M272 544.3c72.9 0 134-24.1 178.7-65.3l-87.1-67.1c-24.2 16.2-55.1 25.8-91.6 25.8-70.5 0-130.3-47.5-151.6-111.5H32.9v69.8C77.4 482.8 168.5 544.3 272 544.3z" />
                            <path fill="#FBBC05" d="M120.4 323.5c-10.4-31.5-10.4-65.8 0-97.3V156.4H32.9c-39.7 77.5-39.7 168.1 0 245.6l87.5-69.8z" />
                            <path fill="#EA4335" d="M272 107.6c38.7-.6 75.9 13.3 104.1 38.6l78-78C405.1 24.5 343.9 0 272 0 168.5 0 77.4 61.5 32.9 156.4l87.5 69.8c21.3-64 81.1-111.5 151.6-118.6z" />
                          </svg>
                        </div>
                        <div className="truncate">
                          <p className="font-medium text-gray-900">Google</p>
                          <p className="text-sm text-gray-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-medium shrink-0">
                        Connected
                      </span>
                    </div>
                  )}

                  {isGithubUser && (
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex items-center gap-4 min-w-0 pr-2">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 border border-gray-200 shadow-sm">
                          <svg className="h-6 w-6 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="truncate">
                          <p className="font-medium text-gray-900">GitHub</p>
                          <p className="text-sm text-gray-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-medium shrink-0">
                        Connected
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Two-Factor Authentication */}
            <TwoFactorAuth user={user} onUpdate={loadUser} />

            {/* Current Subscription */}
            <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 sm:p-8">
              <SectionHeader icon={CreditCard} title="Current Subscription" />

              {subscription ? (
                <div className="space-y-4">
                  <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm font-medium text-blue-600 mb-1">Active Plan</p>
                        <h3 className="text-2xl font-medium text-gray-900">
                          {subscription.storageLabel}
                        </h3>
                      </div>
                      <span className="px-2.5 py-1 bg-white text-[#0b57d0] border border-blue-200 rounded-full text-xs font-medium capitalize">
                        {subscription.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-medium text-gray-500 mb-0.5">Billing Interval</p>
                        <p className="text-sm font-medium text-gray-900 capitalize">{subscription.billingInterval}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500 mb-0.5">Member Since</p>
                        <p className="text-sm font-medium text-gray-900">{new Date(subscription.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button 
                      onClick={() => navigate('/plans')}
                      className="flex-1 py-2.5 px-4 bg-white text-[#0b57d0] border border-gray-300 hover:bg-gray-50 text-sm font-medium rounded-full transition-colors"
                    >
                      Change Plan
                    </button>
                    {subscription.isPaused ? (
                      <button 
                        onClick={handleResume}
                        className="flex-1 py-2.5 px-4 bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 text-sm font-medium rounded-full transition-colors"
                      >
                        Resume
                      </button>
                    ) : (
                      <button 
                        onClick={handlePause}
                        className="flex-1 py-2.5 px-4 bg-white text-orange-600 border border-gray-300 hover:bg-orange-50 text-sm font-medium rounded-full transition-colors"
                      >
                        Pause
                      </button>
                    )}
                    <button 
                      onClick={handleCancel}
                      className="flex-1 py-2.5 px-4 bg-white text-red-600 border border-gray-300 hover:bg-red-50 text-sm font-medium rounded-full transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                  <p className="text-gray-500 text-sm mb-4">No active subscription found</p>
                  <button
                    onClick={() => navigate("/plans")}
                    className="py-2.5 px-6 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors"
                  >
                    View Plans
                  </button>
                </div>
              )}
            </div>

            {/* Subscription History */}
            <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 sm:p-8">
              <SectionHeader icon={CreditCard} title="Subscription History" iconColor="text-gray-400" />
              
              <div className="space-y-3">
                {allSubscriptions.length > 0 ? (
                  allSubscriptions.map((sub) => (
                    <div key={sub._id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                      <div>
                        <p className="text-xs font-medium text-gray-500 capitalize mb-0.5">{sub.billingInterval} Plan</p>
                        <h4 className="text-sm font-medium text-gray-900">{sub.storageLabel || "N/A"}</h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">{new Date(sub.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${
                          sub.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' : 
                          sub.status === 'canceled' ? 'bg-red-50 text-red-700 border-red-200' : 
                          'bg-yellow-50 text-yellow-700 border-yellow-200'
                        }`}>
                          {sub.isPaused ? "Paused" : sub.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm text-center py-4">No history found</p>
                )}
              </div>
            </div>

            {/* Session Management */}
            <div className="bg-white border border-red-100 rounded-3xl shadow-sm p-6 sm:p-8">
              <SectionHeader icon={LogOut} title="Danger Zone" iconColor="text-red-500" />

              <div className="space-y-4">
                <div className="p-5 bg-red-50 border border-red-100 rounded-2xl">
                  <h3 className="font-medium text-red-700 text-sm mb-1">Current Session</h3>
                  <p className="text-sm text-red-600/80 mb-4">Log out from your current browser session only.</p>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2.5 px-4 bg-white text-red-600 text-sm font-medium rounded-full border border-red-200 hover:bg-red-50 transition-colors"
                  >
                    Log Out Now
                  </button>
                </div>

                <div className="p-5 bg-red-50 border border-red-100 rounded-2xl">
                  <h3 className="font-medium text-red-700 text-sm mb-1">All Devices</h3>
                  <p className="text-sm text-red-600/80 mb-4">Log out from everywhere including mobile and other browsers.</p>
                  <button
                    onClick={handleLogoutAll}
                    className="w-full py-2.5 px-4 bg-red-600 text-white text-sm font-medium rounded-full hover:bg-red-700 transition-colors"
                  >
                    Log Out Everywhere
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
