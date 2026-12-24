const events = [
  { id: 1, title: "Web Development Workshop", category: "Technology", date: "2027-01-15", attendees: 35 },
  { id: 2, title: "Campus Welcome Day", category: "Campus", date: "2027-01-10", attendees: 120 },
  { id: 3, title: "JavaScript Bootcamp", category: "Technology", date: "2027-02-05", attendees: 48 },
  { id: 4, title: "Spring Career Fair", category: "Career", date: "2027-02-12", attendees: 200 },
  { id: 5, title: "Design Fundamentals", category: "Design", date: "2027-01-20", attendees: 25 },
  { id: 6, title: "Networking Night", category: "Career", date: "2027-01-08", attendees: 65 },
  { id: 7, title: "Advanced JavaScript", category: "Technology", date: "2027-03-01", attendees: 42 }
];

// filter events by category
const filterEventsCategory = (array, category) => {
    const results = array.filter((event) => event.category.toLowerCase() === category.toLowerCase());
    console.log(results);
    return results;
}

// filter events by searching for a title
const filterEventsTitle = (array, token) => {
    const results = array.filter((event) => event.title.toLowerCase().includes(token.toLowerCase()));
        console.log(results);
        return results;
}

// filter events by attendance, ascending is default
const filterEventsAttendance = (array, direction) => {
  const sorted = [...array].sort((a, b) => a.attendees - b.attendees);
  
  if (direction && direction === "descending") {
    sorted.reverse();
  }
  console.log(sorted)
  return sorted;
}

// finds the stats for all events of the array passed into it, if a category is passed as an argument, it will return the stats for that category of events

const getEventStats = (events, category) => {  
  const filteredEvents = category ? [...events].filter((event) => event.category.toLowerCase() === category.toLowerCase()) : events;
  
  if (filteredEvents.length === 0) {
    const error = {
        success: false,
        message: "No events match your search",
        data: null
    };
    
    console.error(error);
    return error;
  }
  
  function calculateAttendance(array) {
      let count = 0;
      for (let i = 0; i < array.length; i++) {
        count += array[i].attendees;
      }
      return count;
    }
  
  function calculateAverage(array) {
    const total = calculateAttendance(array);
    const average = Math.floor(total / array.length);
    return average;
  }
  
  function findHighest(array) {
    return array.reduce((highest, item) => 
      Math.max(highest, item.attendees), 0
    );
  }
  
  function findLowest(array) {
  return array.reduce((lowest, item) => 
    Math.min(lowest, item.attendees), Infinity
  );
}
  
  // push results
  const result = {
        "Total Events": filteredEvents.length,
        "Total Attendees": calculateAttendance(filteredEvents),
        "Average Attendance" : calculateAverage(filteredEvents),
        "Highest Attended": findHighest(filteredEvents),
        "Lowest Attended": findLowest(filteredEvents)
    };
    return result;
}

getEventStats(events, "technology");

