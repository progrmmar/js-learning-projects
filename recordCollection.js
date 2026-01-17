const recordCollection = {
    2548: {
        albumTitle: "Slippery When Wet",
        artist: "Bon Jovi",
        tracks: ["Let It Rock", "You Give Love a Bad Name"]
    },
    2468: {
        albumTitle: "1999",
        artist: "Prince",
        tracks: ["1999", "Little Red Corvette"]
    },
    1245: {
        artist: "Robert Palmer",
        tracks: []
    },
    5439: {
        albumTitle: "ABBA Gold"
    }
};

function updateRecords(records, id, prop, value) {
    const record = records[id];
    //return value;
    if (!value) {
        delete record[prop];
        return records;
    }
    // prop == tracks
    if (prop == "tracks") {
        if (prop in record && value) {
            record["tracks"].push(value);
            return records;
        }
        record[prop] = [value];
        return records;
    }
    // prop instead of tracks
    record[prop] = value;
}
/*const value = "arjun";
recordCollection[5439].tracks = [value];
// calling the updateRecord
console.log(recordCollection[5439]);*/
console.log(
    updateRecords(recordCollection, 5439, "tracks", "Take a Chance on Me")
);
