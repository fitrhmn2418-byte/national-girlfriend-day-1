function nextPage(number){


document.querySelectorAll(".page").forEach(page=>{


page.classList.remove("active");


});


document.getElementById("page"+number)
.classList.add("active");



if(number == 3){

    typingEffect();

}


}






// START MUSIC

function startLove(){


let music=document.getElementById("bgMusic");



music.play().catch(()=>{

console.log("Music blocked by browser");

});



nextPage(2);


}








// LOVE MESSAGE


const text = `

Happy National Girlfriend Day, Princess ❤️

Untuk wanita terhebat dalam hidup i, terima kasih sebab masih ada dengan i dari day 1 sampai sekarang. Terima kasih sebab sentiasa percaya dengan i, sentiasa support i, dan sentiasa berada di sisi i walaupun banyak benda yang kita dah lalui bersama.

Princess, i nak you tahu yang i sangat hargai setiap usaha, pengorbanan, kasih sayang, dan masa yang you bagi dekat i. You bukan sekadar seseorang yang i sayang, tapi you adalah seseorang yang buat hidup i rasa lebih bermakna. I bersyukur sangat sebab dapat kenal you dan dapat jadi sebahagian daripada perjalanan hidup you.

I tahu mungkin ada banyak benda yang you dah lalui sebelum ni, banyak luka yang you simpan sendiri, banyak perkara yang pernah buat you rasa penat dan kecewa. I mungkin tak mampu ubah semua yang dah berlaku, tapi i janji i akan cuba sedaya upaya untuk heal hati you, jaga perasaan you, dan buat you rasa disayangi setiap hari.

I nak bahagiakan you dengan cara yang you selalu impikan. I nak jadi orang yang buat you tersenyum bila you sedih, orang yang dengar cerita you bila dunia terasa terlalu berat, dan orang yang sentiasa ada bila you perlukan tempat untuk bersandar.

Princess, kalau suatu hari dunia terasa terlalu berat untuk you, you kena ingat satu benda... i akan sentiasa jadi tempat yang selamat untuk you. You tak perlu hadap semuanya seorang diri, sebab i ada dekat sini untuk you. I akan tetap pilih you, tetap jaga you, dan tetap sayang you dalam apa jua keadaan.

Terima kasih sebab hadir dalam hidup i dan buat i rasa dihargai. Terima kasih sebab jadi wanita yang kuat, baik, dan luar biasa.

ILOVEYOUU SO MUCH PRINCESS ❤️

Semoga i dapat terus berada di sisi you, buat you bahagia, dan jadi seseorang yang boleh buat you rasa tenang seperti mana you layak dapat.

MESTI YOU SUKA KAN LAGU NI DULU I SELALU GELAK BILA DENGAR LAGU NI SEBAB BADAK DAN IKAN TAPI SEKARANG I DAH TAU SEBENARNYA LAGU NI ADALAH LAGU UNTUK SESEORANG YANG NAK SANGAT BAHAGIAKAN AND PULIHKAN SESEORANG DARI HARI II YANG BERAT

AND SEKARANG I DAH JUMPA ORANGNYA ITS YOU SAYANGG ❤️

`;





let index=0;

let typingStarted=false;




function typingEffect(){


if(typingStarted){

return;

}


typingStarted=true;



let typing=document.getElementById("typing");


typing.innerHTML="";



function write(){


if(index < text.length){


typing.innerHTML += text.charAt(index);


index++;



setTimeout(write,25);


}


}



write();



}