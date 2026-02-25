import React, { useEffect, useState } from "react";
import "./App.css";

import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";

// 🔥 Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCQ2cyhWfWvlVEc6M7vnTmSMA_brAl63F4",
  authDomain: "homeautomation-95b96.firebaseapp.com",
  databaseURL: "https://homeautomation-95b96-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "homeautomation-95b96",
  storageBucket: "homeautomation-95b96.firebasestorage.app",
  messagingSenderId: "968887956939",
  appId: "1:968887956939:web:ee6d38ece9137bf9f0b24e"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function App() {
  const [device1, setDevice1] = useState(false);
  const [device2, setDevice2] = useState(false);

  useEffect(() => {
    const d1Ref = ref(db, "device1State");
    const d2Ref = ref(db, "device2State");

    onValue(d1Ref, (snapshot) => {
      setDevice1(snapshot.val());
    });

    onValue(d2Ref, (snapshot) => {
      setDevice2(snapshot.val());
    });
  }, []);

  const toggleDevice1 = () => {
    set(ref(db, "device1State"), !device1);
  };

  const toggleDevice2 = () => {
    set(ref(db, "device2State"), !device2);
  };

  return (
    <div className="container">
      <h1>🏠 Smart Home Control</h1>

      <div className="card">
        <h2>LED Control</h2>
        <p>Status: <span className={device1 ? "on" : "off"}>
          {device1 ? "ON" : "OFF"}
        </span></p>
        <button onClick={toggleDevice1}>
          Toggle LED
        </button>
      </div>

      <div className="card">
        <h2>Buzzer Control</h2>
        <p>Status: <span className={device2 ? "on" : "off"}>
          {device2 ? "ON" : "OFF"}
        </span></p>
        <button onClick={toggleDevice2}>
          Toggle Buzzer
        </button>
      </div>
    </div>
  );
}

export default App;