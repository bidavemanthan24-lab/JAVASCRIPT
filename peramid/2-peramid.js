let rows = 5;

for (let i = 1; i <= rows; i++) {
    let pattern = "";

    // Print spaces
    for (let j = 1; j <= rows - i; j++) {
        pattern += " ";
    }

    // Print stars
    for (let k = 1; k <= (2 * i - 1); k++) {
        pattern += "*";
    }

    console.log(pattern);
}












let r=5;
for(let i=1; i<=r; i++){
    let par = "";

    for(let j=1; j<=r-i; j++){
        par += " ";
    }
    for(let k=1; k<=(2*i-1); k++){
        par += "*";
    }
    console.log(par);
}






















let p=7;
for(let i=1; i<=p; i++){
    let parr = "";
    
    for(let j=1; j<=p-i; j++){
        parr += " ";
    }
    for(let k=1; k<=(2*i-1); k++){
        parr += "*";
    }
    console.log(parr);
}












let s=7;
for(let i=1; i<=s; i++){
    let a = "";
    
    for(let j=1; j<=s-i; j++){
      a += " ";
    }
    for(let k=1; k<=(2*i-1); k++){
        a += "*";
    }
    console.log(a);
}

