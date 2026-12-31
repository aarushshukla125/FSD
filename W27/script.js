async function showBattery() {
    const battery = await navigator.getBattery();
    console.log(battery);
    console.log("Level: " + battery.level);
    console.log("Charging: " + battery.charging);
}
showBattery();