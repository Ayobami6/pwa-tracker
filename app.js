async function sendLocation(position) {
  const payload = {
    lat: position.coords.latitude,
    lng: position.coords.longitude,
    timestamp: new Date().toISOString(),
  };
  console.log("Sending:", payload);

  await fetch("https://your-backend.com/location", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  console.log("Sending location to the backend server!!!")
}

function handleError(error) {
  console.error("Error getting location:", error);
}

if ("geolocation" in navigator) {
  navigator.geolocation.watchPosition(sendLocation, handleError, {
    enableHighAccuracy: true,
    maximumAge: 10000,
    timeout: 5000,
  });
} else {
  alert("Geolocation not supported");
}
