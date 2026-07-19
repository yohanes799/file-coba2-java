// let data = [15,9,30,40,18,7];
// console.log(`data = ${data}`);

//////////////////////////////// acending

// let jojo = function(){
//     // looping indext
//     for(let i = 0; i < data.length - 1; i++){
//         // looping value
//         for(let j = 0; j < data.length - 1; j++){
//             if(data[j] > data[j + 1]){
//                 // algoritma bubble sort
//                 temp = data[j];
//                 data[j] = data[j + 1];
//                 data[j + 1] = temp;
//             }
//         }

//         console.log(`proses ke ${i+1} = ${data.join(' - ')}`)
//     }
// }


/////////////////////////////////////////////////////////////////


    // let bs = function(){
    //     // looping indext
    //     for(let i = 0; i < data.length-1 ; i++){
    //         // looping peerbandingan data
    //         for(let j = 0; j < data.length-1; j++){
    //             // algoritma buuble short
    //             if(data[j] > data[j+1]){
    //                 temp = data[j];
    //                 data[j] = data[j+1];
    //                 data[j+1] = temp;
    //                 // [data[j], data[j+1]] = [data[j+1], data[j]];
    //             }
    //         }
    
    //         console.log(`proses ke ${i+1} = ${data.join(' - ')}`);
    //     }
    // }


//////////////////////////////////////// decnding

    let data2 = [70,3,4,56,29,20,15];
    let bs = function(){
        for(let i = 0; i < data2.length - 1; i++){
            for(j = 0; j < data2.length - 1; j++){
                if(data2[j] < data2[j + 1]){
                    [data2[j], data2[j + 1] ]=[data2[j + 1], data2[j]];
                    
            }
        }
        console.log(`proses ke ${i+1} = ${data2.join(' - ')}`);
    }
    
}

bs();





// studi kasus 2
// let nilai = [75, 60, 85, 90, 55, 70, 95, 80, 65, 50];
// let compand = function(){
//     for(let i = 0; i < nilai.length - 1; i++){
//         for(let j = 0; j < nilai.length - 1; j++){
//             if(nilai[j] > nilai[j + 1]){
//                 [nilai[j], nilai[j + 1]] = [nilai[j + 1], nilai[j]];
//             }
//         }
//     }
// }

// compand();
//  console.log(`nilai akhir = ${nilai.join(' - ')}`);


