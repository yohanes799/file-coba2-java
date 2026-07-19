let val, val2, result;
let ob1, ob2, icon;
function klik(){
    val = document.getElementById('val').value;
    ob1 = parseInt(val);
    val2 = document.getElementById('val2').value;
    ob2 = parseInt(val2);

    icon = document.getElementById('icon').value;

    switch(icon){
        case '+': result = ob1 + ob2;
        break 
        case '-': result = ob1 - ob2;  
        break;
        case '*': result = ob1 * ob2;
        break;
        case '/': result = ob1 / ob2;
        break;
    }

    alert(result);
    
}

let x = 12;

if( x <= 10 ){
    console.log('x is less than or equal to 10');
} else{
    console.log('x is greater than 10');
}


// let val;
// function klik() {
//   val = document.getElementById('val').value;
//   console.log(val);
// }
