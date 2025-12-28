import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom"; // Added for navigation
// Import your logo - make sure to add the logo.jpg to your project
import logo from '../assets/logo.jpg';

// Import React Icons
import {
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaShieldAlt,
  FaCheck,
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserPlus,
  FaKey,
  FaQrcode,
  FaArrowLeft,
  FaUserTie,
  FaTruck,
  FaShoppingCart,
} from "react-icons/fa";

// Initial users
const initialUsers = [
  {
    id: "1",
    fullName: "Ahmed Hassan",
    email: "manager@pakeezafoods.com",
    password: "password123",
    twoFactorEnabled: true,
    role: "manager",
  },
  {
    id: "2",
    fullName: "Fatima Malik",
    email: "supplier@pakeezafoods.com",
    password: "password123",
    twoFactorEnabled: true,
    role: "supplier",
  },
  {
    id: "3",
    fullName: "Sarah Khan",
    email: "customer@pakeezafoods.com",
    password: "password123",
    twoFactorEnabled: false,
    role: "customer",
  },
];

// Available roles
const availableRoles = [
  {
    value: "customer",
    label: "Customer",
    description: "Purchase frozen food products",
    icon: <FaShoppingCart className="me-2" />
  },
  {
    value: "supplier",
    label: "Supplier",
    description: "Supply products to PAKEEZA",
    icon: <FaTruck className="me-2" />
  },
  {
    value: "manager",
    label: "Manager",
    description: "Manage operations and users",
    icon: <FaUserTie className="me-2" />
  }
];

const screens = {
  LOGIN: "login",
  REGISTER: "register",
  FORGOT: "forgotPassword",
  RESET_PASSWORD: "resetPassword",
  TWO_FACTOR_SETUP: "twoFactorSetup",
  TWO_FACTOR_VERIFY: "twoFactorVerify",
};

function simulateServerDelay(callback) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(callback());
    }, 1200);
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 8;
}

function getUserInitials(name) {
  if (!name) return "PF";
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
}

function getPasswordStrength(password) {
  if (!password) {
    return {
      percent: 0,
      variant: "danger",
      feedback: "Password must be at least 8 characters long",
    };
  }

  let strength = 0;
  if (password.length >= 8) strength += 25;
  if (/[A-Z]/.test(password)) strength += 25;
  if (/[0-9]/.test(password)) strength += 25;
  if (/[^A-Za-z0-9]/.test(password)) strength += 25;

  let variant = "danger";
  let feedback = "Weak: Add uppercase letters, numbers, or symbols";

  if (strength >= 75) {
    variant = "success";
    feedback = "Strong password!";
  } else if (strength >= 50) {
    variant = "warning";
    feedback = "Medium: Add more variety for a stronger password";
  }

  return { percent: strength, variant, feedback };
}

const PakeezaAuthPage = () => {
  const navigate = useNavigate(); // Added for navigation
  const [screen, setScreen] = useState(screens.LOGIN);
  const [users, setUsers] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(null);

  // Theme: follow system preference
  const [darkTheme, setDarkTheme] = useState(() =>
    window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? true
      : false
  );

  // Alerts by logical screen
  const [alerts, setAlerts] = useState({
    login: null,
    register: null,
    forgot: null,
    resetPassword: null,
    twoFactorSetup: null,
    twoFactorVerify: null,
  });

  // Loading states
  const [loading, setLoading] = useState({
    loginBtn: false,
    registerBtn: false,
    resetBtn: false,
    savePasswordBtn: false,
    verifyTwoFactorBtn: false,
    submitTwoFactorBtn: false,
  });

  // Forms
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "customer", // Default role
    termsChecked: false,
  });

  const [forgotEmail, setForgotEmail] = useState("");
  const [resetPasswordForm, setResetPasswordForm] = useState({
    newPassword: "",
    confirmNewPassword: "",
  });

  const [twoFactorSetupCode, setTwoFactorSetupCode] = useState("");
  const [twoFactorVerifyCode, setTwoFactorVerifyCode] = useState("");

  const [resetToken, setResetToken] = useState(null);

  // Password visibility
  const [showPassword, setShowPassword] = useState({
    loginPassword: false,
    registerPassword: false,
    registerConfirmPassword: false,
    newPassword: false,
    confirmNewPassword: false,
  });

  // Success modal
  const [successModal, setSuccessModal] = useState({
    show: false,
    title: "",
    message: "",
    callback: null,
  });

  // ====================
  // Derived State
  // ====================

  const registerPasswordStrength = useMemo(
    () => getPasswordStrength(registerForm.password),
    [registerForm.password]
  );

  const newPasswordStrength = useMemo(
    () => getPasswordStrength(resetPasswordForm.newPassword),
    [resetPasswordForm.newPassword]
  );

  // ====================
  // Theme sync
  // ====================

  useEffect(() => {
    if (darkTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkTheme]);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => setDarkTheme(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // ====================
  // Generic helpers
  // ====================

  const setAlert = (key, message, type = "danger") => {
    setAlerts((prev) => ({ ...prev, [key]: { message, type } }));
  };

  const hideAlert = (key) => {
    setAlerts((prev) => ({ ...prev, [key]: null }));
  };

  const setLoadingButton = (key, value) => {
    setLoading((prev) => ({ ...prev, [key]: value }));
  };

  const openSuccessModal = (title, message, callback) => {
    setSuccessModal({ show: true, title, message, callback: callback || null });
  };

  const closeSuccessModal = () => {
    setSuccessModal((prev) => {
      const cb = prev.callback;
      if (cb) cb();
      return { show: false, title: "", message: "", callback: null };
    });
  };

  const navigateTo = (target) => setScreen(target);

  // ====================
  // Handlers
  // ====================

  // Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = loginForm;

    if (!validateEmail(email)) {
      setAlert("login", "Please enter a valid email address");
      return;
    }
    if (!password) {
      setAlert("login", "Please enter your password");
      return;
    }

    hideAlert("login");
    setLoadingButton("loginBtn", true);

    try {
      const result = await simulateServerDelay(() => {
        const user = users.find(
          (u) => u.email === email && u.password === password
        );
        if (user) return { success: true, user };
        return { success: false, error: "Invalid email or password" };
      });

      if (result.success) {
        setCurrentUser(result.user);
        if (result.user.twoFactorEnabled) {
          navigateTo(screens.TWO_FACTOR_VERIFY);
        } else {
          updateUserInterface(result.user);
          openSuccessModal(
            "Welcome Back!",
            `Successfully signed in as ${result.user.fullName} (${result.user.role})`,
            () => {
              // Navigate to banner page
              navigate("/banner");
            }
          );
        }
      } else {
        setAlert("login", result.error);
      }
    } catch (err) {
      setAlert("login", "An error occurred. Please try again.");
    } finally {
      setLoadingButton("loginBtn", false);
    }
  };

  // Register
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    const {
      fullName,
      email,
      password,
      confirmPassword,
      role,
      termsChecked,
    } = registerForm;

    if (!fullName.trim()) {
      setAlert("register", "Please enter your full name");
      return;
    }
    if (!validateEmail(email)) {
      setAlert("register", "Please enter a valid email address");
      return;
    }
    if (!validatePassword(password)) {
      setAlert("register", "Password must be at least 8 characters long");
      return;
    }
    if (password !== confirmPassword) {
      setAlert("register", "Passwords do not match");
      return;
    }
    if (!role) {
      setAlert("register", "Please select your role");
      return;
    }
    if (!termsChecked) {
      setAlert(
        "register",
        "You must agree to the Terms of Service and Privacy Policy"
      );
      return;
    }

    hideAlert("register");
    setLoadingButton("registerBtn", true);

    try {
      const result = await simulateServerDelay(() => {
        if (users.some((u) => u.email === email)) {
          return { success: false, error: "Email already in use" };
        }

        const newUser = {
          id: Date.now().toString(),
          fullName: fullName.trim(),
          email,
          password,
          role,
          twoFactorEnabled: role === "manager" || role === "supplier", // Auto-enable 2FA for business roles
        };

        setUsers((prev) => [...prev, newUser]);
        setCurrentUser(newUser);

        return { success: true, user: newUser };
      });

      if (result.success) {
        updateUserInterface(result.user);

        // For manager/supplier roles, go to 2FA setup
        if (result.user.role === "manager" || result.user.role === "supplier") {
          navigateTo(screens.TWO_FACTOR_SETUP);
        } else {
          // For customers, show success message and redirect to login
          openSuccessModal(
            "Account Created Successfully!",
            `Your ${result.user.role} account has been created. Please login to continue.`,
            () => {
              // Reset registration form
              setRegisterForm({
                fullName: "",
                email: "",
                password: "",
                confirmPassword: "",
                role: "customer",
                termsChecked: false,
              });
              // Redirect to login page
              navigateTo(screens.LOGIN);
            }
          );
        }
      } else {
        setAlert("register", result.error);
      }
    } catch (err) {
      setAlert("register", "An error occurred. Please try again.");
    } finally {
      setLoadingButton("registerBtn", false);
    }
  };

  // Forgot
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail(forgotEmail)) {
      setAlert("forgot", "Please enter a valid email address");
      return;
    }

    hideAlert("forgot");
    setLoadingButton("resetBtn", true);

    try {
      await simulateServerDelay(() => {
        const user = users.find((u) => u.email === forgotEmail);
        if (user) {
          const token = Math.random().toString(36).substring(2, 15);
          console.log("Reset token:", token);
          setResetToken(token);
          setCurrentUser(user);
        }
        return { success: true };
      });

      setAlert(
        "forgot",
        "If an account with that email exists, a password reset link has been simulated.",
        "success"
      );
      setTimeout(() => navigateTo(screens.RESET_PASSWORD), 2000);
    } catch (err) {
      setAlert("forgot", "An error occurred. Please try again.");
    } finally {
      setLoadingButton("resetBtn", false);
    }
  };

  // Reset password
  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    const { newPassword, confirmNewPassword } = resetPasswordForm;

    if (!validatePassword(newPassword)) {
      setAlert(
        "resetPassword",
        "Password must be at least 8 characters long"
      );
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setAlert("resetPassword", "Passwords do not match");
      return;
    }

    hideAlert("resetPassword");
    setLoadingButton("savePasswordBtn", true);

    try {
      const result = await simulateServerDelay(() => {
        if (currentUser && resetToken) {
          const updated = { ...currentUser, password: newPassword };
          setCurrentUser(updated);
          setUsers((prev) =>
            prev.map((u) => (u.id === updated.id ? updated : u))
          );
          return { success: true };
        }
        return { success: false, error: "Invalid reset token" };
      });

      if (result.success) {
        openSuccessModal(
          "Password Reset Successful!",
          "Your password has been updated. You can now sign in with your new password.",
          () => navigateTo(screens.LOGIN)
        );
      } else {
        setAlert("resetPassword", result.error);
      }
    } catch (err) {
      setAlert("resetPassword", "An error occurred. Please try again.");
    } finally {
      setLoadingButton("savePasswordBtn", false);
    }
  };

  // 2FA Setup
  const handleTwoFactorSetupSubmit = async (e) => {
    e.preventDefault();

    if (!twoFactorSetupCode || twoFactorSetupCode.length !== 6) {
      setAlert("twoFactorSetup", "Please enter a valid 6-digit code");
      return;
    }

    hideAlert("twoFactorSetup");
    setLoadingButton("verifyTwoFactorBtn", true);

    try {
      const result = await simulateServerDelay(() => {
        if (/^\d{6}$/.test(twoFactorSetupCode)) {
          if (currentUser) {
            const updated = { ...currentUser, twoFactorEnabled: true };
            setCurrentUser(updated);
            setUsers((prev) =>
              prev.map((u) => (u.id === updated.id ? updated : u))
            );
          }
          return { success: true };
        }
        return { success: false, error: "Invalid verification code" };
      });

      if (result.success) {
        updateUserInterface(currentUser);
        const roleName = currentUser?.role === "manager" ? "Manager" :
          currentUser?.role === "supplier" ? "Supplier" : "Customer";
        openSuccessModal(
          "Two-Factor Authentication Enabled!",
          `Your ${roleName} account is now secured with two-factor authentication. Welcome to PAKEEZA FROZEN FOODS!`,
          () => {
            // Navigate to dashboard or home page after 2FA setup
            navigate("/banner");
          }
        );
      } else {
        setAlert("twoFactorSetup", result.error);
      }
    } catch (err) {
      setAlert("twoFactorSetup", "An error occurred. Please try again.");
    } finally {
      setLoadingButton("verifyTwoFactorBtn", false);
    }
  };

  const handleSkipTwoFactor = (e) => {
    e.preventDefault();
    updateUserInterface(currentUser);
    const roleName = currentUser?.role === "manager" ? "Manager" :
      currentUser?.role === "supplier" ? "Supplier" : "Customer";
    openSuccessModal(
      "Account Created Successfully!",
      `Welcome to PAKEEZA FROZEN FOODS as a ${roleName}. You can enable two-factor authentication later in your security settings.`,
      () => {
        // Navigate to dashboard or home page
        navigate("/banner");
      }
    );
  };

  // 2FA Verify
  const handleTwoFactorVerifySubmit = async (e) => {
    e.preventDefault();

    if (!twoFactorVerifyCode.match(/^\d{6}$/)) {
      setAlert("twoFactorVerify", "Please enter a valid 6-digit code");
      return;
    }

    hideAlert("twoFactorVerify");
    setLoadingButton("submitTwoFactorBtn", true);

    try {
      const result = await simulateServerDelay(() => ({ success: true }));

      if (result.success) {
        updateUserInterface(currentUser);
        const roleName = currentUser?.role === "manager" ? "Manager" :
          currentUser?.role === "supplier" ? "Supplier" : "Customer";
        openSuccessModal(
          "Authentication Successful!",
          `Welcome back, ${currentUser?.fullName || ""}! (${roleName})`,
          () => {
            // Navigate to dashboard after 2FA verification
            navigate("/banner");
          }
        );
      } else {
        setAlert("twoFactorVerify", result.error);
      }
    } catch (err) {
      setAlert("twoFactorVerify", "An error occurred. Please try again.");
    } finally {
      setLoadingButton("submitTwoFactorBtn", false);
    }
  };

  // Dashboard UI hook (now only logs)
  const updateUserInterface = (user) => {
    console.log("User logged in:", user);
    // You can store user in localStorage or context for persistence
    if (user) {
      localStorage.setItem('pakeezaUser', JSON.stringify(user));
    }
  };

  // Render helpers
  const currentAlert = alerts;
  const renderAlert = (key) => {
    const alert = currentAlert[key];
    if (!alert) return null;
    const cls =
      alert.type === "success"
        ? "alert alert-success"
        : alert.type === "info"
          ? "alert alert-info"
          : "alert alert-danger";
    return (
      <div className={cls} role="alert">
        {alert.message}
      </div>
    );
  };

  const renderLoadingButtonContent = (btnKey, label) => {
    const isLoading = loading[btnKey];
    return (
      <>
        <span className={isLoading ? "d-none" : ""}>{label}</span>
        <span
          className={`loading-spinner ${isLoading ? "" : "d-none"}`}
        />
      </>
    );
  };

  // Role badge class (kept in case you need it somewhere else)
  const getRoleBadgeClass = (role) => {
    if (role === "manager") return "role-badge badge-manager";
    if (role === "supplier") return "role-badge badge-supplier";
    return "role-badge badge-customer";
  };

  // Get role icon (kept in case you reuse in other components)
  const getRoleIcon = (role) => {
    if (role === "manager") return <FaUserTie className="me-2" />;
    if (role === "supplier") return <FaTruck className="me-2" />;
    return <FaShoppingCart className="me-2" />;
  };

  // ====================
  // JSX
  // ====================

  return (
    <div className="pakeeza-body">
      <div className="container py-4">
        {/* Auth container */}
        <div className="auth-container" id="authContainer">
          <div className="auth-content">
            {/* Header */}
            <div className="site-header">
              <div className="company-logo">
                <img src={logo} alt="PAKEEZA FROZEN FOODS Logo" className="logo-image" />
              </div>
              <h1 className="site-logo">PAKEEZA FROZEN FOODS</h1>
              <p className="site-tagline">
                Premium Quality | Fresh Delivery | Trusted Partner
              </p>
            </div>

            {/* LOGIN */}
            {screen === screens.LOGIN && (
              <div className="auth-screen active" id="loginScreen">
                <h2 className="text-center mb-4">Welcome Back</h2>
                {renderAlert("login")}
                <form onSubmit={handleLoginSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="loginEmail"
                      className="form-label"
                    >
                      <FaEnvelope className="me-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="loginEmail"
                      placeholder="Enter your email"
                      value={loginForm.email}
                      onChange={(e) =>
                        setLoginForm((p) => ({
                          ...p,
                          email: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="loginPassword"
                      className="form-label"
                    >
                      <FaLock className="me-2" />
                      Password
                    </label>
                    <div className="password-wrapper">
                      <input
                        type={
                          showPassword.loginPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        id="loginPassword"
                        placeholder="Enter your password"
                        value={loginForm.password}
                        onChange={(e) =>
                          setLoginForm((p) => ({
                            ...p,
                            password: e.target.value,
                          }))
                        }
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        tabIndex={-1}
                        onClick={() =>
                          setShowPassword((p) => ({
                            ...p,
                            loginPassword: !p.loginPassword,
                          }))
                        }
                      >
                        {showPassword.loginPassword ? (
                          <FaEyeSlash />
                        ) : (
                          <FaEye />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="mb-3 d-flex justify-content-between align-items-center">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="rememberMe"
                        checked={loginForm.remember}
                        onChange={(e) =>
                          setLoginForm((p) => ({
                            ...p,
                            remember: e.target.checked,
                          }))
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="rememberMe"
                      >
                        Remember me
                      </label>
                    </div>
                    <button
                      type="button"
                      className="form-link btn btn-link p-0 border-0"
                      onClick={() => {
                        hideAlert("login");
                        navigateTo(screens.FORGOT);
                      }}
                    >
                      <FaKey className="me-1" />
                      Forgot Password?
                    </button>
                  </div>
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="loginBtn"
                      disabled={loading.loginBtn}
                    >
                      <FaUser className="me-2" />
                      {renderLoadingButtonContent(
                        "loginBtn",
                        "Sign In"
                      )}
                    </button>
                  </div>
                </form>
                <p className="text-center mt-4">
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    className="form-link btn btn-link p-0 border-0"
                    onClick={() => {
                      hideAlert("login");
                      navigateTo(screens.REGISTER);
                    }}
                  >
                    <FaUserPlus className="me-1" />
                    Create Account
                  </button>
                </p>
              </div>
            )}

            {/* REGISTER */}
            {screen === screens.REGISTER && (
              <div className="auth-screen active" id="registerScreen">
                <h2 className="text-center mb-4">Join Our Community</h2>
                {renderAlert("register")}
                <form onSubmit={handleRegisterSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="registerFullName"
                      className="form-label"
                    >
                      <FaUser className="me-2" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="registerFullName"
                      placeholder="Enter your full name"
                      value={registerForm.fullName}
                      onChange={(e) =>
                        setRegisterForm((p) => ({
                          ...p,
                          fullName: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="registerEmail"
                      className="form-label"
                    >
                      <FaEnvelope className="me-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="registerEmail"
                      placeholder="Enter your email"
                      value={registerForm.email}
                      onChange={(e) =>
                        setRegisterForm((p) => ({
                          ...p,
                          email: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  {/* Role Selection */}
                  <div className="mb-4">
                    <label className="form-label">
                      <FaUserTie className="me-2" />
                      Select Your Role
                    </label>
                    <div className="role-selection">
                      {availableRoles.map((roleOption) => (
                        <div
                          key={roleOption.value}
                          className={`role-option ${registerForm.role === roleOption.value ? 'selected' : ''}`}
                          onClick={() =>
                            setRegisterForm((p) => ({
                              ...p,
                              role: roleOption.value,
                            }))
                          }
                        >
                          <div className="role-icon">
                            {roleOption.icon}
                          </div>
                          <div className="role-details">
                            <div className="role-label">{roleOption.label}</div>
                            <div className="role-description">{roleOption.description}</div>
                          </div>
                          <div className="role-check">
                            {registerForm.role === roleOption.value && (
                              <FaCheck className="text-primary" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="registerPassword"
                      className="form-label"
                    >
                      <FaLock className="me-2" />
                      Password
                    </label>
                    <div className="password-wrapper">
                      <input
                        type={
                          showPassword.registerPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        id="registerPassword"
                        placeholder="Create a strong password"
                        value={registerForm.password}
                        onChange={(e) =>
                          setRegisterForm((p) => ({
                            ...p,
                            password: e.target.value,
                          }))
                        }
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        tabIndex={-1}
                        onClick={() =>
                          setShowPassword((p) => ({
                            ...p,
                            registerPassword: !p.registerPassword,
                          }))
                        }
                      >
                        {showPassword.registerPassword ? (
                          <FaEyeSlash />
                        ) : (
                          <FaEye />
                        )}
                      </button>
                    </div>
                    <div className="password-strength-meter mt-2">
                      <div
                        className={`password-strength bg-${registerPasswordStrength.variant}`}
                        style={{
                          width: `${registerPasswordStrength.percent}%`,
                        }}
                      />
                    </div>
                    <small className="password-feedback text-muted">
                      {registerPasswordStrength.feedback}
                    </small>
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="confirmPassword"
                      className="form-label"
                    >
                      <FaLock className="me-2" />
                      Confirm Password
                    </label>
                    <div className="password-wrapper">
                      <input
                        type={
                          showPassword.registerConfirmPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        id="confirmPassword"
                        placeholder="Confirm your password"
                        value={registerForm.confirmPassword}
                        onChange={(e) =>
                          setRegisterForm((p) => ({
                            ...p,
                            confirmPassword: e.target.value,
                          }))
                        }
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        tabIndex={-1}
                        onClick={() =>
                          setShowPassword((p) => ({
                            ...p,
                            registerConfirmPassword:
                              !p.registerConfirmPassword,
                          }))
                        }
                      >
                        {showPassword.registerConfirmPassword ? (
                          <FaEyeSlash />
                        ) : (
                          <FaEye />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mb-3 form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="termsCheck"
                      checked={registerForm.termsChecked}
                      onChange={(e) =>
                        setRegisterForm((p) => ({
                          ...p,
                          termsChecked: e.target.checked,
                        }))
                      }
                      required
                    />
                    <label
                      className="form-check-label"
                      htmlFor="termsCheck"
                    >
                      I agree to the{" "}
                      <span className="form-link">Terms of Service</span>{" "}
                      and{" "}
                      <span className="form-link">Privacy Policy</span>
                    </label>
                  </div>
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="registerBtn"
                      disabled={loading.registerBtn}
                    >
                      <FaUserPlus className="me-2" />
                      {renderLoadingButtonContent(
                        "registerBtn",
                        "Create Account"
                      )}
                    </button>
                  </div>
                </form>
                <p className="text-center mt-4">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="form-link btn btn-link p-0 border-0"
                    onClick={() => navigateTo(screens.LOGIN)}
                  >
                    <FaArrowLeft className="me-1" />
                    Sign In
                  </button>
                </p>
              </div>
            )}

            {/* FORGOT PASSWORD */}
            {screen === screens.FORGOT && (
              <div
                className="auth-screen active"
                id="forgotPasswordScreen"
              >
                <h2 className="text-center mb-4">
                  Reset Your Password
                </h2>
                <p className="text-center mb-4">
                  Enter your email address and we&apos;ll simulate a
                  password reset flow for this demo.
                </p>
                {renderAlert("forgot")}
                <form onSubmit={handleForgotSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="resetEmail"
                      className="form-label"
                    >
                      <FaEnvelope className="me-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="resetEmail"
                      placeholder="Enter your email"
                      value={forgotEmail}
                      onChange={(e) =>
                        setForgotEmail(e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="resetBtn"
                      disabled={loading.resetBtn}
                    >
                      <FaKey className="me-2" />
                      {renderLoadingButtonContent(
                        "resetBtn",
                        "Continue"
                      )}
                    </button>
                  </div>
                </form>
                <p className="text-center mt-4">
                  <button
                    type="button"
                    className="form-link btn btn-link p-0 border-0"
                    onClick={() => navigateTo(screens.LOGIN)}
                  >
                    <FaArrowLeft className="me-1" />
                    Back to Sign In
                  </button>
                </p>
              </div>
            )}

            {/* RESET PASSWORD */}
            {screen === screens.RESET_PASSWORD && (
              <div
                className="auth-screen active"
                id="resetPasswordScreen"
              >
                <h2 className="text-center mb-4">
                  Create New Password
                </h2>
                <p className="text-center mb-4">
                  Your new password must be different from your
                  previous password.
                </p>
                {renderAlert("resetPassword")}
                <form onSubmit={handleResetPasswordSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="newPassword"
                      className="form-label"
                    >
                      <FaLock className="me-2" />
                      New Password
                    </label>
                    <div className="password-wrapper">
                      <input
                        type={
                          showPassword.newPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        id="newPassword"
                        placeholder="Enter new password"
                        value={resetPasswordForm.newPassword}
                        onChange={(e) =>
                          setResetPasswordForm((p) => ({
                            ...p,
                            newPassword: e.target.value,
                          }))
                        }
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        tabIndex={-1}
                        onClick={() =>
                          setShowPassword((p) => ({
                            ...p,
                            newPassword: !p.newPassword,
                          }))
                        }
                      >
                        {showPassword.newPassword ? (
                          <FaEyeSlash />
                        ) : (
                          <FaEye />
                        )}
                      </button>
                    </div>
                    <div className="password-strength-meter mt-2">
                      <div
                        className={`password-strength bg-${newPasswordStrength.variant}`}
                        style={{
                          width: `${newPasswordStrength.percent}%`,
                        }}
                      />
                    </div>
                    <small className="password-feedback text-muted">
                      {newPasswordStrength.feedback}
                    </small>
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="confirmNewPassword"
                      className="form-label"
                    >
                      <FaLock className="me-2" />
                      Confirm New Password
                    </label>
                    <div className="password-wrapper">
                      <input
                        type={
                          showPassword.confirmNewPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        id="confirmNewPassword"
                        placeholder="Confirm new password"
                        value={resetPasswordForm.confirmNewPassword}
                        onChange={(e) =>
                          setResetPasswordForm((p) => ({
                            ...p,
                            confirmNewPassword: e.target.value,
                          }))
                        }
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        tabIndex={-1}
                        onClick={() =>
                          setShowPassword((p) => ({
                            ...p,
                            confirmNewPassword:
                              !p.confirmNewPassword,
                          }))
                        }
                      >
                        {showPassword.confirmNewPassword ? (
                          <FaEyeSlash />
                        ) : (
                          <FaEye />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="savePasswordBtn"
                      disabled={loading.savePasswordBtn}
                    >
                      <FaKey className="me-2" />
                      {renderLoadingButtonContent(
                        "savePasswordBtn",
                        "Update Password"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2FA SETUP */}
            {screen === screens.TWO_FACTOR_SETUP && (
              <div
                className="auth-screen active"
                id="twoFactorSetupScreen"
              >
                <h2 className="text-center mb-4">
                  Enhanced Security Setup
                </h2>
                <p className="text-center mb-4">
                  {currentUser?.role === "manager" || currentUser?.role === "supplier"
                    ? "As a business account, we require Two-Factor Authentication for enhanced security."
                    : "We recommend enabling Two-Factor Authentication for enhanced security."}
                </p>
                {renderAlert("twoFactorSetup")}

                <div className="text-center mb-4">
                  <div className="alert alert-info">
                    <FaShieldAlt className="me-2" />
                    <strong>Security Notice:</strong>{" "}
                    {currentUser?.role === "manager" || currentUser?.role === "supplier"
                      ? "Business accounts require two-factor authentication to protect sensitive data and transactions."
                      : "This feature helps protect your account with an extra layer of security."}
                  </div>
                </div>

                <form onSubmit={handleTwoFactorSetupSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="verificationCode2FA"
                      className="form-label"
                    >
                      <FaQrcode className="me-2" />
                      Enter 6-digit code from your authenticator app
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="verificationCode2FA"
                      placeholder="000000"
                      maxLength={6}
                      value={twoFactorSetupCode}
                      onChange={(e) =>
                        setTwoFactorSetupCode(
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      required
                    />
                    <small className="text-muted">
                      Use Google Authenticator, Authy, or similar apps
                    </small>
                  </div>
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="verifyTwoFactorBtn"
                      disabled={loading.verifyTwoFactorBtn}
                    >
                      <FaShieldAlt className="me-2" />
                      {renderLoadingButtonContent(
                        "verifyTwoFactorBtn",
                        "Enable Two-Factor Authentication"
                      )}
                    </button>
                    {currentUser?.role === "customer" && (
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        id="skipTwoFactorBtn"
                        onClick={handleSkipTwoFactor}
                      >
                        Skip for Now
                      </button>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* 2FA VERIFY */}
            {screen === screens.TWO_FACTOR_VERIFY && (
              <div
                className="auth-screen active"
                id="twoFactorVerifyScreen"
              >
                <h2 className="text-center mb-4">
                  Two-Factor Authentication
                </h2>
                <p className="text-center mb-4">
                  Enter the 6-digit code from your authenticator app.
                </p>
                {renderAlert("twoFactorVerify")}
                <form onSubmit={handleTwoFactorVerifySubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="twoFactorCode"
                      className="form-label"
                    >
                      <FaQrcode className="me-2" />
                      Authentication Code
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="twoFactorCode"
                      placeholder="000000"
                      maxLength={6}
                      value={twoFactorVerifyCode}
                      onChange={(e) =>
                        setTwoFactorVerifyCode(
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      required
                    />
                  </div>
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="submitTwoFactorBtn"
                      disabled={loading.submitTwoFactorBtn}
                    >
                      <FaCheck className="me-2" />
                      {renderLoadingButtonContent(
                        "submitTwoFactorBtn",
                        "Verify & Continue"
                      )}
                    </button>
                  </div>
                </form>
                <p className="text-center mt-4">
                  <button
                    type="button"
                    className="form-link btn btn-link p-0 border-0"
                    onClick={() => navigateTo(screens.LOGIN)}
                  >
                    <FaArrowLeft className="me-1" />
                    Back to Sign In
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {successModal.show && (
        <div className="success-modal show" id="successModal">
          <div className="success-modal-content">
            <div className="success-icon">
              <FaCheck />
            </div>
            <h4 id="successTitle">{successModal.title}</h4>
            <p id="successMessage">{successModal.message}</p>
            <button
              className="btn btn-primary"
              id="successOkBtn"
              onClick={closeSuccessModal}
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PakeezaAuthPage;