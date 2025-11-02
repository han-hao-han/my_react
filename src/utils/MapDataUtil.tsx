import axios from 'axios';

const MAP_DATA_URL = "http://192.168.20.45:8080/count_map";

export async function getChinaMapGeoJsonFromLocalFile() {
    try {
      const response = await axios.get('/maps/chinaMapGeoJSON.json');
      return response.data;
    } catch (error) {
      console.error('Error fetching the geojson file:', error);
      return {};
    }
}

export async function getChinaDataFromLocalFile() {
    try {
      const response = await axios.get('/maps/chinaMapData.json');
      return response.data;
    } catch (error) {
      console.error('Error fetching the geojson file:', error);
      return {};
    }
}

export async function getChinaDataFromAPI() {
    try {
        const response = await axios.get(MAP_DATA_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching the china data file:', error);
        return {};
    }
}