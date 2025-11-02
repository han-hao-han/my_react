import axios from 'axios';

export async function fetchNodeLinkDatasetsFromFolder() {
    try {
        const datasetsList = await fetch("/datasets/list.json");
        return await datasetsList.json();
    } catch (error) {
        console.error("Failed to fetch datasets list from local folder", error);
        return [];
    }
}

const defaultColors = [
    "#a6cee3", "#1f78b4", "#33a02c", "#b2df8a", "#fb9a99",
    "#66c2a5", "#fc8d62", "#8da0cb", "#e78ac3", "#a6d854",
    "#ffd92f", "#e5c494", "#b3b3b3", "#1b9e77", "#d95f02",
    "#7570b3", "#e7298a", "#66a61e", "#e6ab02", "#a6761d",
    "#666666", "#3288bd", "#99d594", "#d53e4f", "#f46d43",
    "#abdda4", "#66c2a5", "#8c510a", "#d8b365", "#5ab4ac",
    "#f6e8c3", "#c7eae5", "#fddbc7", "#b3cde3", "#8c96c6",
    "#810f7c", "#d7301f", "#f03b20", "#fd8d3c", "#feb24c",
    "#1b9e77", "#d95f02", "#7570b3", "#e7298a", "#66a61e",
    "#e6ab02", "#a6761d", "#666666", "#3288bd", "#99d594",
    "#d53e4f", "#f46d43", "#abdda4", "#66c2a5", "#8c510a",
    "#d8b365", "#5ab4ac", "#f6e8c3", "#c7eae5", "#fddbc7",
    "#b3cde3", "#8c96c6", "#810f7c", "#d7301f", "#f03b20",
    "#fd8d3c", "#feb24c", "#1b9e77", "#d95f02", "#7570b3",
    "#e7298a", "#66a61e", "#e6ab02", "#a6761d", "#666666",
    "#3288bd", "#99d594", "#d53e4f", "#f46d43", "#abdda4",
    "#66c2a5", "#8c510a", "#d8b365", "#5ab4ac", "#f6e8c3",
    "#c7eae5", "#fddbc7", "#b3cde3", "#8c96c6", "#810f7c",
    "#d7301f", "#f03b20", "#fd8d3c", "#feb24c", "#1b9e77"
];

let colorIndex = 0;
const domainColorMap = {};

function generateSimilarStyleColor() {
    const hue = Math.floor(Math.random() * 360);
    const saturation = 60 + Math.floor(Math.random() * 20); // 饱和度在 60% - 80% 之间
    const lightness = 50 + Math.floor(Math.random() * 20); // 亮度在 50% - 70% 之间
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}


function getColorForDomain(domain) {
    if (!domainColorMap[domain]) {
        if (colorIndex >= defaultColors.length) {
            domainColorMap[domain] = generateSimilarStyleColor();
        } else {
            domainColorMap[domain] = defaultColors[colorIndex];
            colorIndex++;
        }
    }
    return domainColorMap[domain];
}


export async function fetchNodeLinkDataFromFolder(nodeLinkDataFileName: string) {
    if (!nodeLinkDataFileName) return {nodes: [], links: []};
    try {
        const nodeLinkData = await fetch(`/force_graph_datas/${nodeLinkDataFileName}.json`);
        return await nodeLinkData.json();
    } catch (error) {
        console.error(`Failed to fetch data ${nodeLinkDataFileName} from local folder`, error);
        return null;
    }
}

export async function fetchColoredNodeLinkDataFromFolder(nodeLinkDataFileName: string) {
    if (!nodeLinkDataFileName) return {nodes: [], links: []};
    try {
        const nodeLinkData = await fetch(`/datasets/${nodeLinkDataFileName}.json`);
        const nodeLinkDataJSON =  await nodeLinkData.json();
        nodeLinkDataJSON.nodes.forEach(node => {
                       node.color = getColorForDomain(node.domain);

        });
        return nodeLinkDataJSON;
    } catch (error) {
        console.error(`Failed to fetch data ${nodeLinkDataFileName} from local folder`, error);
        return null;
    }
}

function applyFilter(item, filter) {
    const {field, relation, condition} = filter;
    const value = item[field];

    switch (relation) {
        case 'include':
            return value.includes(condition);
        case 'exclude':
            return !value.includes(condition);
        case 'equal':
            return value === condition;
        case 'notEqual':
            return value !== condition;
        // Add more cases as needed
        default:
            return false;
    }
}

function applyAdditionalAttributes(item, additionalAttributes) {
    additionalAttributes.forEach(attr => {
        if (item.filtered === attr.filtered) {
            item[attr.attribution] = attr.value;
        }
    });
}

export async function fetchFilteredNodeLinkDataFromFolder(nodeLinkDataFileName, nodeLinkFilters, additionalAttributes) {
    // filters:
    // [{"type": "node", "field": "id", "relation": "include", "condition": "someText"},
    // {"type": "link", "field": "target", "relation": "include", "condition": "someText"},
    // {...}]

    // additionalAttributes:
    // [{"filtered": true, "attribution": "color", "value": "#000000"}]
    try {
        const nodeLinkData = await fetch(`/datasets/${nodeLinkDataFileName}.json`);
        const nodeLinkDataJson = await nodeLinkData.json();

        // Initialize filtered fields
        nodeLinkDataJson.nodes.forEach(node => {
            node.filtered = false;
            node.color = getColorForDomain(node.domain);
        });
        nodeLinkDataJson.links.forEach(link => link.filtered = false);

        nodeLinkFilters.forEach(filter => {
            if (filter.type === "node") {
                nodeLinkDataJson.nodes.forEach(node => {
                    if (applyFilter(node, filter)) {
                        node.filtered = true;
                        applyAdditionalAttributes(node, additionalAttributes);
                    }
                });
            } else if (filter.type === "link") {
                nodeLinkDataJson.links.forEach(link => {
                    if (applyFilter(link, filter)) {
                        link.filtered = true;
                        applyAdditionalAttributes(link, additionalAttributes);
                    }
                });
            }
        });

        return nodeLinkDataJson;
    } catch (error) {
        console.error(`Failed to fetch filtered data ${nodeLinkDataFileName} from local folder`, error);
        return null;
    }
}


const API_BASE_URL = 'http://192.168.20.45:8080/';

export async function fetchNodeLinkDatasetsFromApi() {
    try {
        const response = await fetch(`${API_BASE_URL}/datasets/list`);
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch datasets list from API", error);
        return [];
    }
}

export async function fetchNodeLinkDataFromApi(nodeLinkDataFileName) {
    if (!nodeLinkDataFileName) return {nodes: [], links: []};
    try {
        const response = await fetch(`${API_BASE_URL}/datasets/${nodeLinkDataFileName}`);
        return await response.json();
    } catch (error) {
        console.error(`Failed to fetch data ${nodeLinkDataFileName} from API`, error);
        return null;
    }
}

export async function fetchColoredNodeLinkDataFromApi(nodeLinkDataFileName) {
    if (!nodeLinkDataFileName) return {nodes: [], links: []};
    try {
        const response = await fetch(`${API_BASE_URL}/datasets/${nodeLinkDataFileName}`);
        const nodeLinkDataJSON = await response.json();
        nodeLinkDataJSON.nodes.forEach(node => {
            node.color = getColorForDomain(node.domain);
        });
        return nodeLinkDataJSON;
    } catch (error) {
        console.error(`Failed to fetch data ${nodeLinkDataFileName} from API`, error);
        return null;
    }
}

export async function fetchFilteredNodeLinkDataFromApi(nodeLinkDataFileName, nodeLinkFilters, additionalAttributes) {
    try {
        const response = await fetch(`${API_BASE_URL}/datasets/${nodeLinkDataFileName}`);
        const nodeLinkDataJson = await response.json();

        // Initialize filtered fields
        nodeLinkDataJson.nodes.forEach(node => {
            node.filtered = false;
            node.color = getColorForDomain(node.domain);
        });
        nodeLinkDataJson.links.forEach(link => link.filtered = false);

        nodeLinkFilters.forEach(filter => {
            if (filter.type === "node") {
                nodeLinkDataJson.nodes.forEach(node => {
                    if (applyFilter(node, filter)) {
                        node.filtered = true;
                        applyAdditionalAttributes(node, additionalAttributes);
                    }
                });
            } else if (filter.type === "link") {
                nodeLinkDataJson.links.forEach(link => {
                    if (applyFilter(link, filter)) {
                        link.filtered = true;
                        applyAdditionalAttributes(link, additionalAttributes);
                    }
                });
            }
        });

        return nodeLinkDataJson;
    } catch (error) {
        console.error(`Failed to fetch filtered data ${nodeLinkDataFileName} from API`, error);
        return null;
    }
}
