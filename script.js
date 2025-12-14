function volume_sphere() {
    // Retrieve radius value from input field
    const radiusInput = document.getElementById("radius").value;
    const radius = parseFloat(radiusInput);

    // Reference to the output field
    const volumeField = document.getElementById("volume");

    // Validate input: must be a non-negative number
    if (isNaN(radius) || radius < 0) {
        volumeField.value = NaN;
        return;
    }

    // Calculate volume of the sphere: V = (4/3) * π * r³
    const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

    // Display result rounded to four decimal places
    volumeField.value = volume.toFixed(4);
}