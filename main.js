let vote = 18;

if(vote < 18 && vote >= 0) {
    console.log(`insufficiente`);
    
}else if(vote >= 18 && vote < 21) {
    console.log(`sufficiente`);
}else if(vote >= 21 && vote < 24){
    console.log(`buono`);
}else if(vote >= 24 && vote < 27){ 
    console.log(`distinto`);
}else if(vote >= 27 && vote <= 29){ 
    console.log(`ottimo`);
}else if(vote == 30){ 
    console.log(`eccellente`);
}else{
    console.log(`voto non valido`);
}

switch (true) {
    case vote >= 0 && vote < 18:
        console.log(`insufficente`);
        
        break;

    case vote >= 18 && vote < 21:
        console.log(`sufficiente`);
        break;

    case vote >= 21 && vote < 24:
        console.log(`buono`);
        break;
    
    case vote >= 24 && vote < 27:
        console.log(`distinto`);
        break;

    case vote >= 27 && vote <= 29:
        console.log(`ottimo`);
        break;
    case vote == 30:
        console.log(`eccellente`);
        break

    default:
        console.log(`Voto non valido`);
        
}