import { createContext, useState, useEffect, useCallback, useContext } from "react";
import { BookContext } from "./BookContext";

export const SettingsContext = createContext();

export default function SettingsProvider({ children }) {
  const { addNotification } = useContext(BookContext);
  const [settings, setSettings] = useState({
    library_name: "Lumina Library",
    librarian_name: "Ishwarya A.",
    default_due_days: "14"
  });

  const fetchSettings = useCallback(async () => {
    try {
      const response = await fetch('/api/settings');
      const data = await response.json();
      if (Object.keys(data).length > 0) {
        setSettings(prev => ({ ...prev, ...data }));
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (newSettings) => {
    try {
      const response = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      });
      if (response.ok) {
        setSettings(prev => ({ ...prev, ...newSettings }));
        addNotification("System settings updated!");
      }
    } catch (error) {
      addNotification("Failed to update settings.", "error");
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}
