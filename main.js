let num = 0;
let num2 = 0;

for (let i = 1; i <= 20; i++){
    if (i % 2 == 0){
        console.log(i);
    }else{
        num = num + i;
        num2++;
    }
}
console.log(`la somma dei numeri è ${num}`);
console.log(`i numeri dispari sono ${num2}`);
console.log(`la media dei numeri dispari è ${num / num2}`);


