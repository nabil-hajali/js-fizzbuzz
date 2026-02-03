// creare un ciclo for che mi stampi i numeri da 1 a 100
// usare un operatore modulo che mi permette di individuare i multipli di 3 e 5
// stampare Fizz se il numero è multiplo di 3
// stampare Buzz se il numero è multiplo di 5
// se il numero è sia multiplo di 3 che di 5 allora bisogna stampare fizzbuzz


for(let i = 1; i<=100; i++){
    if(i%3 == 0 && i%5 == 0){
        console.log(i,'FizzBuzz');
        
    } else if(i%3 == 0){
        console.log(i,'fizz');
        
    } else if(i%5 == 0){
        console.log(i,'buzz');
        
   
    } else{
        console.log(i);
            
     }
    

    
}       