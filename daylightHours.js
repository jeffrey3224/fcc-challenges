/* 
Rules: 

December 21st is the winter solstice for the northern hemisphere and the summer solstice for the southern hemisphere. That means it's the day with the least daylight in the north and the most daylight in the south.

Given a latitude number from -90 to 90, return a rough approximation of daylight hours on the solstice using the following table: */

function daylightHours(latitude) {
  const solsticeMap = {
    "-90": 24,
    "-75": 23,
    "-60": 21,
    "-45": 15,
    "-30": 13,
    "-15": 12,
    "0": 12,
    "15": 11,
    "30": 10,
    "45": 9,
    "60": 6,
    "75": 2,
    "90": 0
  };

  const solsticeKeys = Object.keys(solsticeMap);
  let closestDistance = Infinity;
  let closestLatitude = null;

  for (let i = 0; i < solsticeKeys.length; i++) {
    const lat = solsticeKeys[i];
    const hours = solsticeMap[lat];
    const distance = Math.abs(latitude - lat);

    if (distance === 0) {
      return hours;
    }

    else if (distance < closestDistance) {
      closestDistance = distance;
      closestLatitude = lat;
    }
  }

  return solsticeMap[closestLatitude];
}
