import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Lock,
  Bell,
  CreditCard,
  Globe,
  Shield,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

export function Settings() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<
    "account" | "security" | "notifications" | "preferences"
  >("account");

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  // Mock user data
  const [accountData, setAccountData] = useState({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (555) 123-4567",
    dateOfBirth: "1995-06-15",
  });

  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: true,
    newsletter: true,
    newArrivals: false,
    restockAlerts: true,
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    currency: "USD",
    theme: "light",
  });

  const handleAccountUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Account information updated successfully!");
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Password changed successfully!");
  };

  const handleNotificationToggle = (
    key: keyof typeof notifications,
  ) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    toast.success("Notification settings updated");
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <Link
        to="/profile"
        className="inline-flex items-center gap-2 text-[#8b6f63] hover:text-[#d4a5a5] mb-8"
      >
        <ArrowLeft size={20} />
        Back to Profile
      </Link>

      <h1 className="text-3xl font-serif text-[#8b6f63] mb-8">
        Settings
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveSection("account")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeSection === "account"
                    ? "bg-[#fef5f1] text-[#d4a5a5]"
                    : "text-[#8b6f63] hover:bg-[#fef5f1]"
                }`}
              >
                <User size={20} />
                <span>Account</span>
              </button>
              <button
                onClick={() => setActiveSection("security")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeSection === "security"
                    ? "bg-[#fef5f1] text-[#d4a5a5]"
                    : "text-[#8b6f63] hover:bg-[#fef5f1]"
                }`}
              >
                <Shield size={20} />
                <span>Security</span>
              </button>
              <button
                onClick={() =>
                  setActiveSection("notifications")
                }
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeSection === "notifications"
                    ? "bg-[#fef5f1] text-[#d4a5a5]"
                    : "text-[#8b6f63] hover:bg-[#fef5f1]"
                }`}
              >
                <Bell size={20} />
                <span>Notifications</span>
              </button>
              <button
                onClick={() => setActiveSection("preferences")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeSection === "preferences"
                    ? "bg-[#fef5f1] text-[#d4a5a5]"
                    : "text-[#8b6f63] hover:bg-[#fef5f1]"
                }`}
              >
                <Globe size={20} />
                <span>Preferences</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Account Settings */}
          {activeSection === "account" && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-serif text-[#8b6f63] mb-6">
                Account Information
              </h2>
              <form
                onSubmit={handleAccountUpdate}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      <User className="inline mr-2" size={14} />
                      First Name
                    </label>
                    <input
                      type="text"
                      value={accountData.firstName}
                      onChange={(e) =>
                        setAccountData({
                          ...accountData,
                          firstName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      <User className="inline mr-2" size={14} />
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={accountData.lastName}
                      onChange={(e) =>
                        setAccountData({
                          ...accountData,
                          lastName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      <Mail className="inline mr-2" size={14} />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={accountData.email}
                      onChange={(e) =>
                        setAccountData({
                          ...accountData,
                          email: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      <Phone
                        className="inline mr-2"
                        size={14}
                      />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={accountData.phone}
                      onChange={(e) =>
                        setAccountData({
                          ...accountData,
                          phone: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={accountData.dateOfBirth}
                      onChange={(e) =>
                        setAccountData({
                          ...accountData,
                          dateOfBirth: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
                >
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {/* Security Settings */}
          {activeSection === "security" && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-2xl font-serif text-[#8b6f63] mb-6">
                  Change Password
                </h2>
                <form
                  onSubmit={handlePasswordChange}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      <Lock className="inline mr-2" size={14} />
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      <Lock className="inline mr-2" size={14} />
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">
                      <Lock className="inline mr-2" size={14} />
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
                  >
                    Update Password
                  </button>
                </form>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg text-[#8b6f63] mb-4">
                  Two-Factor Authentication
                </h3>
                <p className="text-sm text-[#8b6f63]/70 mb-4">
                  Add an extra layer of security to your account
                </p>
                <button className="px-6 py-3 border border-[#d4a5a5] text-[#d4a5a5] rounded-full hover:bg-[#fef5f1] transition-colors">
                  Enable 2FA
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg text-[#8b6f63] mb-4">
                  Payment Methods
                </h3>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between p-4 bg-[#fef5f1] rounded-lg">
                    <div className="flex items-center gap-3">
                      <CreditCard
                        className="text-[#d4a5a5]"
                        size={24}
                      />
                      <div>
                        <p className="text-[#8b6f63]">
                          •••• •••• •••• 4242
                        </p>
                        <p className="text-sm text-[#8b6f63]/70">
                          Expires 12/25
                        </p>
                      </div>
                    </div>
                    <button className="text-sm text-red-600 hover:underline">
                      Remove
                    </button>
                  </div>
                </div>
                <button className="px-6 py-3 border border-[#d4a5a5] text-[#d4a5a5] rounded-full hover:bg-[#fef5f1] transition-colors">
                  Add Payment Method
                </button>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeSection === "notifications" && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-serif text-[#8b6f63] mb-6">
                Notification Preferences
              </h2>
              <div className="space-y-4">
                {Object.entries(notifications).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-4 bg-[#fef5f1] rounded-lg"
                    >
                      <div>
                        <p className="text-[#8b6f63] capitalize">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .trim()}
                        </p>
                        <p className="text-sm text-[#8b6f63]/70">
                          {key === "orderUpdates" &&
                            "Get updates on your orders"}
                          {key === "promotions" &&
                            "Receive special offers and discounts"}
                          {key === "newsletter" &&
                            "Weekly beauty tips and trends"}
                          {key === "newArrivals" &&
                            "Be first to know about new products"}
                          {key === "restockAlerts" &&
                            "Get notified when items are back in stock"}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          handleNotificationToggle(
                            key as keyof typeof notifications,
                          )
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          value ? "bg-[#d4a5a5]" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            value
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}

          {/* Preferences Settings */}
          {activeSection === "preferences" && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-serif text-[#8b6f63] mb-6">
                Preferences
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">
                    <Globe className="inline mr-2" size={14} />
                    Language
                  </label>
                  <select
                    value={preferences.language}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        language: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">
                    Currency
                  </label>
                  <select
                    value={preferences.currency}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        currency: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  >
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>JPY (¥)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">
                    Theme
                  </label>
                  <select
                    value={preferences.theme}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        theme: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="auto">Auto</option>
                  </select>
                </div>
                <button
                  onClick={() =>
                    toast.success(
                      "Preferences saved successfully!",
                    )
                  }
                  className="px-6 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}