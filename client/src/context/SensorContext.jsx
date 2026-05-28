import React, { createContext, useContext, useState } from 'react';

const SensorContext = createContext({
  selectedLocation: 'classroom_101',
  setSelectedLocation: () => {},
  currentReadings: {},
  updateReading: () => {},
});

/**
 * Provides the currently selected location key and a shared map of the latest
 * reading per location across the entire application.
 */
export const SensorProvider = ({ children }) => {
  const [selectedLocation, setSelectedLocation] = useState('classroom_101');
  const [currentReadings, setCurrentReadings] = useState({});

  const updateReading = (locationKey, reading) => {
    setCurrentReadings((prev) => ({ ...prev, [locationKey]: reading }));
  };

  return (
    <SensorContext.Provider
      value={{ selectedLocation, setSelectedLocation, currentReadings, updateReading }}
    >
      {children}
    </SensorContext.Provider>
  );
};

/**
 * Convenience hook — throws if consumed outside SensorProvider.
 * @returns {{ selectedLocation: string, setSelectedLocation: Function,
 *             currentReadings: Object, updateReading: Function }}
 */
export const useSensor = () => {
  const ctx = useContext(SensorContext);
  if (!ctx) {
    throw new Error('useSensor must be used within a SensorProvider');
  }
  return ctx;
};
