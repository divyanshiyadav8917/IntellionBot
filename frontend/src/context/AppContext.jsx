
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats } from "../assets/assets";

const AppContext = createContext();

const getLocalData = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
};

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() =>
    getLocalData("user", null)
  );

  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  // Dark mode is the default theme
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("theme") || "dark"
  );

  const [messages, setMessages] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // New Chat
  const newChat = () => {
    setMessages([]);
    setSelectedChat(null);
    localStorage.removeItem("chatMessages");
  };

  // Toggle Sidebar
  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  // Guest Usage
  const getGuestUsage = () => {
    const today = new Date().toDateString();

    const data = getLocalData("guestData", {
      count: 0,
      date: today,
    });

    if (data.date !== today) {
      const updatedData = { count: 0, date: today };
      localStorage.setItem("guestData", JSON.stringify(updatedData));
      return 0;
    }

    return data.count;
  };

  const increaseGuestUsage = () => {
    const today = new Date().toDateString();

    const data = getLocalData("guestData", {
      count: 0,
      date: today,
    });

    const updatedData = {
      count: data.date === today ? data.count + 1 : 1,
      date: today,
    };

    localStorage.setItem("guestData", JSON.stringify(updatedData));

    return updatedData.count;
  };

  // Apply Theme
  useEffect(() => {
    const isDark = theme === "dark";

    document.documentElement.classList.toggle("dark", isDark);

    document.body.style.backgroundColor = isDark ? "#000" : "#fff";
    document.body.style.color = isDark ? "#fff" : "#000";

    localStorage.setItem("theme", theme);
  }, [theme]);

  // Load Chats
  useEffect(() => {
    setChats(dummyChats || []);
    setSelectedChat(dummyChats?.[0] || null);
  }, []);

  const value = {
    navigate,
    user,
    setUser,
    chats,
    setChats,
    selectedChat,
    setSelectedChat,
    theme,
    setTheme,
    getGuestUsage,
    increaseGuestUsage,
    messages,
    setMessages,
    newChat,
    sidebarOpen,
    toggleSidebar,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
