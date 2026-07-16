// =============================
// PARTICULES
// =============================

const particles = document.querySelector(".particles");


if(particles){

    for(let i = 0; i < 70; i++){

        let p = document.createElement("span");


        let size = Math.random() * 5 + 2;


        p.style.width = size + "px";
        p.style.height = size + "px";


        p.style.left =
        Math.random() * 100 + "%";


        p.style.animationDuration =
        (8 + Math.random() * 12) + "s";


        p.style.animationDelay =
        Math.random() * 10 + "s";


        particles.appendChild(p);

    }

}







// =============================
// TEXTE LETTRE PAR LETTRE
// =============================


const texts =
document.querySelectorAll(".typing");



texts.forEach(text => {


    let content =
    text.innerHTML;


    // nettoyage des anciennes balises

    content =
    content
    .replace(/<br\s*\/?>/gi,"\n")
    .replace(/&nbsp;/g," ")
    .replace(/<[^>]*>/g,"");



    text.innerHTML = "";



    let index = 0;



    function write(){


        if(index < content.length){


            let letter =
            content[index];



            if(letter === "\n"){


                text.innerHTML += "<br>";

            }
            else{


                text.innerHTML += letter;

            }



            index++;


            setTimeout(write,25);



        }
        else{


            let navigation =
            text.closest(".choice")
            ?.querySelector(".navigation");



            if(navigation){


                navigation.style.display="flex";


                setTimeout(()=>{


                    navigation.style.opacity="1";


                },200);


            }


        }


    }



    setTimeout(write,600);



});










// =============================
// ANIMATION DES CARTES
// =============================


const cards =
document.querySelectorAll(
".menu-card,.choice"
);



cards.forEach((card,i)=>{


    card.style.opacity="0";


    card.style.transform =
    "translateY(40px)";



    setTimeout(()=>{


        card.style.transition =
        "1s ease";


        card.style.opacity="1";


        card.style.transform =
        "translateY(0)";



    },300 + i * 150);



});









// =============================
// MUSIQUE PERSISTANTE
// =============================


const music =
document.getElementById("music");


const play =
document.getElementById("playMusic");


const volume =
document.getElementById("volume");





if(music){



    let savedVolume =
    localStorage.getItem("volume");



    if(savedVolume){


        music.volume =
        Number(savedVolume);



        if(volume){

            volume.value =
            savedVolume;

        }


    }
    else{


        music.volume = 0.5;


    }







    let savedTime =
    localStorage.getItem("musicTime");



    if(savedTime){


        music.currentTime =
        Number(savedTime);


    }






    music.play()
    .catch(()=>{


        console.log(
        "Lecture automatique bloquée"
        );


    });








    setInterval(()=>{


        localStorage.setItem(

            "musicTime",

            music.currentTime

        );


    },1000);








    if(play){



        play.onclick = ()=>{



            if(music.paused){


                music.play();


                play.innerHTML="⏸";


            }
            else{


                music.pause();


                play.innerHTML="▶";


            }



        };


    }








    if(volume){



        volume.oninput = ()=>{


            music.volume =
            volume.value;



            localStorage.setItem(

                "volume",

                volume.value

            );


        };


    }



}










// =============================
// TRANSITION ENTRE LES PAGES
// =============================


const links =
document.querySelectorAll("a");



links.forEach(link=>{


    link.addEventListener(
    "click",
    e=>{



        let href =
        link.getAttribute("href");



        if(
            href &&
            href.endsWith(".html")
        ){


            e.preventDefault();



            document.body.style.transition =
            "opacity 0.5s";



            document.body.style.opacity =
            "0";



            setTimeout(()=>{


                window.location.href =
                href;



            },500);



        }



    });



});








// =============================
// CACHER LES BOUTONS AU DEBUT
// =============================


const navs =
document.querySelectorAll(".navigation");



navs.forEach(nav=>{


    nav.style.opacity="0";

    nav.style.display="none";


});