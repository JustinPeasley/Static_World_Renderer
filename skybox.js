"use strict";

/**
 * A static direction cube; the sky shader ignores camera translation.
 * Original skybox by Justin Peasley.
 */
function generateSkybox() {
    const vertices = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const faces = [
        [0, 1, 2, 0, 2, 3], [4, 7, 6, 4, 6, 5],
        [3, 2, 6, 3, 6, 7], [0, 4, 5, 0, 5, 1],
        [1, 5, 6, 1, 6, 2], [0, 3, 7, 0, 7, 4]
    ];
    for (const face of faces) {
        for (const index of face) {
            pointsArray.push(vec3(vertices[index]));
            normalsArray.push(vec3(0, 1, 0));
            colorsArray.push(vec4(1, 1, 1, 1));
            shineArray.push(0);
        }
    }
}

/** Flat distant water under the detailed waves; rebuilt only with the world. */
function generateDistantOcean() {
    const extent = 1000;
    // Stay below even the lowest animated wave to avoid overlapping surfaces.
    const height = seaLevel - waveScale - seaBumpOffset - 0.001;
    const corners = [
        vec3(-extent, height, -extent), vec3(extent, height, -extent),
        vec3(extent, height, extent), vec3(-extent, height, extent)
    ];
    for (const index of [0, 2, 1, 0, 3, 2]) {
        pointsArray.push(corners[index]);
        normalsArray.push(vec3(0, 1, 0));
        colorsArray.push(vec4(0.05, 0.05, 0.5, 1));
        shineArray.push(waterShiny);
    }
}
