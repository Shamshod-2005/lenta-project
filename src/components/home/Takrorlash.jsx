import React from 'react'

const Takrorlash = () => {

    // //experession
    // function Salom() {
    //     console.log("Salom shamshod")
    // }

    // Salom();


    // //declaration
    // const salomBer = function () {
    //     console.log("Assalomu alaykum")
    // }

    // salomBer();

    // //arrow
    // const salomlashish = () => {
    //     console.log("Salom alaykum")
    // }

    // salomlashish();

    // //-----------------------

    // //qiymat qaytaradigan funksiyalar(return bilan qiymat qaytaradi)

    // //

    // function yigindi(a, b) {
    //     return a + b;
    // }

    // let natija = yigindi(1, 2);
    // console.log(natija)

    // const kopaytirish = (a, b) => {
    //     return a * b
    // }

    // let kopaytma = kopaytirish(2, 4)
    // console.log(kopaytma)

    // //parametrli funksiyalar

    // function salom(ism) {
    //     console.log("salom " + ism)
    // }
    // salom("Akmal")


    // const sonlar = ({ a = 1, b = 2, c = 3, d = 4 }) => {

    //     let yigindi = a + b + c + d;
    //     console.log("Yigindi:" + yigindi)
    // }

    // sonlar({ a: 2 });

    // const number = (a = 1, b = 2, c = 3, ...rest) => {

    //     let yigindi = a + b + c;
    //     console.log("Yigindisi:" + yigindi)
    //     console.log("qolganlari:" + rest)
    // }

    // number(1, 2, 3, 4, 5, 6, 7);


    // const x = 3;
    // const y = x;


    // const arr1 = [1, 2, 3, 4]
    // const arr2 = arr1;



    // console.log(arr2)


    const kvadrat = a =>  a * a;
    let natija = kvadrat(5)
    console.log(natija)

    // //-----------------------
    // const salomFunc = function (ism1 = "Nozim", ism2 = "Abbos") {
    //     console.log("Salom " + ism1 + ism2)
    // }

    // salomFunc("akbar", "shamshod");

    // //boshqa funksiya ichida chaqirish

    // function hello() {
    //     console.log("Hello")
    // }

    // function run() {
    //     hello();
    // }


    // run();

    // //callback function  funksiya parametri sifatida berib chaqirish

    // function bajar(funksiya) {
    //     funksiya();
    // }

    // bajar(function () {
    //     console.log("ishladi")
    // })

    // //2-chi usul

    // bajar(() => {
    //     console.log("ishlash bajarildi")
    // })





    return (
        <div>Takrorlash</div>
    )
}

export default Takrorlash