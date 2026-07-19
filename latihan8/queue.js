let entry = [];

let add = function(nama, entry){
    entry.push(nama);
    return entry;
}

let proses = function(entry){
    if(entry.lenght == 0){
        console.log("tidak ada antrkian");
    } else{
        entry.shift(entry);
        return entry;
    }
}