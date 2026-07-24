

for (let i=1; i<=5; i++){
    let patter="";
    for(let j=1; j <=i; j++){
        patter += "* ";
    }
    console.log(patter);
}


for(let i=1; i<=5; i++){
    let par="";
    
    for(let j=1; j<=i; j++){
        par+="* ";
    }
    console.log(par)
}

for (let i = 5; i >= 1; i--) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern);
}