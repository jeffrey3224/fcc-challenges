const rides = [
  { name: "Space Mountain", riders: 85 },
  { name: "Matterhorn", riders: 42 },
  { name: "Rise of the Resistance", riders: 120 },
  { name: "Star Tours", riders: 65 },
  { name: "Big Thunder Mountain", riders: 98 }
];

function findMostPopularRide() {
  let riderCount = 0;
  let mostPopularRide = "";
  
  for (let i = 0; i < rides.length; i++) {
    if (rides[i].riders > riderCount) {
      riderCount = rides[i].riders;
      mostPopularRide = rides[i].name;
    }
  }

  const resultMessage = `Most popular ride: ${mostPopularRide}
  Riders: ${riderCount}`

  console.log(resultMessage);
}

findMostPopularRide()