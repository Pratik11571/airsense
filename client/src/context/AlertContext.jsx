import React, { createContext, useContext, useMemo, useState } from 'react';

const AlertContext = createContext({
  alerts: [],
  addAlert: () => {},
  acknowledgeAlert: () => {},
  unreadCount: 0,
});

/**
 * Provides a global alert list that any component can subscribe to.
 * The Socket.io layer pushes new alerts here via addAlert;
 * components call acknowledgeAlert to update the acknowledged flag locally.
 */
export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]);

  const addAlert = (alert) => {
    setAlerts((prev) => [alert, ...prev]);
  };

  const acknowledgeAlert = (id) => {
    setAlerts((prev) =>
      prev.map((a) => (a._id === id ? { ...a, acknowledged: true } : a))
    );
  };

  const unreadCount = useMemo(
    () => alerts.filter((a) => !a.acknowledged).length,
    [alerts]
  );

  return (
    <AlertContext.Provider value={{ alerts, addAlert, acknowledgeAlert, unreadCount }}>
      {children}
    </AlertContext.Provider>
  );
};

/**
 * Convenience hook — throws if consumed outside AlertProvider.
 * @returns {{ alerts: object[], addAlert: Function,
 *             acknowledgeAlert: Function, unreadCount: number }}
 */
export const useAlertContext = () => {
  const ctx = useContext(AlertContext);
  if (!ctx) {
    throw new Error('useAlertContext must be used within an AlertProvider');
  }
  return ctx;
};
