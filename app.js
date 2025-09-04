//-------------------------------------------
//? 1. Multiplication & Division
//-------------------------------------------

// let x = Number(prompt("Bir sayı giriniz..."));
// let y = Number(prompt("Bir sayı daha giriniz..."));

// console.log("İki sayının toplamı :", x + y );
// console.log("İki sayının bölümü :", x / y );


//-------------------------------------------
//? 2. Area Calculations
//-------------------------------------------

// ! a-) 

// let a = Number(prompt("Üçgenin 1. kenar uzunluğunu giriniz"));
// let b = Number(prompt("Üçgenin 2. kenar uzunluğunu giriniz"));
// let c = Number(prompt("Üçgenin 3. kenar uzunluğunu giriniz"));

// let s = a+b+c;
// let areaOfTriangel= Math.floor((s*(s-a)*(s-b)*(s-c))**0.5)

// console.log("Üçgenin alanı (yaklaşık): ", areaOfTriangel);;

// ! b-) 

// let a = Number(prompt("Dikdörtgenin kısa kenar uzunluğunu giriniz"));
// let b = Number(prompt("Dikdörtgenin uzun kenar uzunluğunu giriniz"));

// console.log("Dikdörgenin alanı: ", a*b);

// ! c-) 

// let r = Number(prompt("Dairenin yarıçap uzunluğunu giriniz"));

// console.log("Dairenin alanı (yaklaşık): ", Math.floor(Math.PI)*(r**2));

// console.log("Dairenin çevresi (yaklaşık): ", Math.floor(2*Math.PI*r));



//-------------------------------------------
//? 1. Temperature Conversion
//-------------------------------------------

// ! a-) 

// let c = Number(prompt("Havanın sıcaklığını Celcius (°C) olarak giriniz"));

// let f = (c * 9/5) + 32;
// console.log(c, "Celcius" , f , "Fahrenheit");


// ! b-) 

// let f = Number(prompt("Havanın sıcaklığını Fahrenheit (°F) olarak giriniz"));

// let c = (f - 32) * 5/9;
// console.log(f,  "Fahrenheit", c , "Celcius");


//-------------------------------------------
//? 4. Print Today's Date Separately
//-------------------------------------------

// const today = new Date();
// const day = today.getDate();
// const month = today.getMonth() + 1;
// const year = today.getFullYear();

// console.log("Day:", day);
// console.log("Month:", month);
// console.log("Year:", year);


//-------------------------------------------
//? 5. Even or Odd Check
//-------------------------------------------

// let x = Number(prompt("Bir sayı giriniz..."));

// let y= x%2;

// console.log("Çift mi :", y===0);
// console.log("Tekm mi :", y===1);


//-------------------------------------------
//? 6. Sum and Average of Three Numbers
//-------------------------------------------

// let x = Number(prompt("Bir sayı giriniz..."));
// let y = Number(prompt("Bir sayı daha giriniz..."));
// let z = Number(prompt("Bir sayı daha giriniz..."));

// console.log("Üç sayının toplamı :", x + y + z );
// console.log("Üç sayının ortalaması :", (x + y + z) / 3  );


//-------------------------------------------
//? 6. Sum and Average of Three Numbers
//-------------------------------------------

// let x = Number(prompt("Bir sayı giriniz..."));

// console.log("Sayı sıfır (0) mı :", x===0);
// console.log("Sayı pozitif mi :", x>0);
// console.log("Sayı negatif mi :", x<0);



// let zero = x*1;
// let positive = x-x;

// console.log("Sayı Sıfır (0) mı :", zero===0);
// console.log("Sayı Pozitif mi :", positive ===0 && x!==0 );

