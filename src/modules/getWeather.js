export async function getWeather(location) {
    let encodedLocation = encodeURIComponent(location);
    try {
        let response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodedLocation}?unitGroup=us&contentType=json`);

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        let processedResponse = await response.json();
        let temperature = processedResponse.currentConditions.temp;
        let address = processedResponse.resolvedAddress.toUpperCase();
        let icon = processedResponse.currentConditions.icon;
        let condition = processedResponse.currentConditions.conditions; 

        return { address, temperature, icon, condition };
    } catch(err) {
        console.log(err);
    }
}