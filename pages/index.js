import { JsonDatabase } from "wio.db";
import { obfuscate } from "../functions/obfuscator.js";

const servers = new JsonDatabase({ databasePath: "database/servers" })

/**
 * @param {{ id: string, user: string}}
 * @returns {any}
*/

export async function errorPage({ id, error }) {

    const iconURL = servers.get(`${id}.iconURL`)
    const name = servers.get(`${id}.name`)

    const code = `
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name}</title>
    <link rel="icon" href="${iconURL}" type="image/x-icon">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
</head>
<style>
    * {
        border: none;
        box-shadow: none;
        box-sizing: border-box;
        font-style: normal;
        margin: 0;
        transition: all 0.2s ease-in-out;
        text-decoration: none;
        letter-spacing: 0.5px;
        resize: none;
        outline: none;
        border: 0;
        scroll-behavior: smooth;
    }

    main {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 1%;
        background-color: #0b0e13;
    }

    main .circles {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        overflow: hidden;
        z-index: 0;
    }

    main .circles li {
        position: absolute;
        display: block;
        background-color: #12171f9b;;
        width: 20px;
        height: 20px;
        list-style: none;
        border-radius: 10%;
        bottom: -150px;
        animation: animate 25s linear infinite;
    }

    main .circles li:nth-child(1) {
        left: 25%;
        width: 80px;
        height: 80px;
        animation-delay: 0s;
    }

    main .circles li:nth-child(2) {
        left: 10%;
        width: 30px;
        height: 30px;
        animation-delay: 2s;
        animation-duration: 12s;
    }

    main .circles li:nth-child(3) {
        left: 70%;
        width: 30px;
        height: 30px;
        animation-delay: 4s;
        animation-duration: 12s;
    }

    main .circles li:nth-child(4) {
        left: 40%;
        width: 60px;
        height: 60px;
        animation-delay: 0s;
        animation-duration: 18s;
    }

    main .circles li:nth-child(5) {
        left: 65%;
        width: 30px;
        height: 30px;
        animation-delay: 0s;
    }

    main .circles li:nth-child(6) {
        left: 75%;
        width: 110px;
        height: 110px;
        animation-delay: 3s;
    }

    main .circles li:nth-child(7) {
        left: 35%;
        width: 150px;
        height: 150px;
        animation-delay: 7s;
    }

    main .circles li:nth-child(8) {
        left: 50%;
        width: 35px;
        height: 35px;
        animation-delay: 15s;
        animation-duration: 45s;
    }

    main .circles li:nth-child(9) {
        left: 20%;
        width: 25px;
        height: 25px;
        animation-delay: 2s;
        animation-duration: 35s;
    }

    main .circles li:nth-child(10) {
        left: 85%;
        width: 150px;
        height: 150px;
        animation-delay: 0s;
        animation-duration: 11s;
    }

    @keyframes animate {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
            border-radius: 0;
        }

        100% {
            transform: translateY(-1000px) rotate(720deg);
            opacity: 0;
            border-radius: 50%;
        }
    }

    main .containerAviso {
        opacity: 0;
        display: flex;
        min-width: 20rem;
        width: 26rem;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        background-color: #191a1d;
        border-radius: 0.6rem;
        filter: drop-shadow(0px 0px 50px rgba(0, 0, 0, 0.219));
        transform: scale(0.9);
    }

    main .containerAviso h1 {
        font-size: 1.8em;
        color: white;
        padding: 2%;

    }

    main .containerAviso p {
        color: rgb(172, 172, 172);
        text-align: center;
        padding: 2%;

    }

    main .containerAviso img {
        height: 8em;
        width: 8em;
        border-radius: 100%;
        margin-bottom: 8%;
        padding: 2%;
        filter: drop-shadow(0px 0px 10px rgba(0, 0, 0, 0.219));
        rotate: 50deg;
    }

    main .containerAviso a {
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        width: 90%;
        margin: 5%;
        text-align: center;
        padding: 3%;
        background-color: #32343b;
        border-radius: 0.6rem;
        color: white;
    }

    main .containerAviso a:hover {
        background-color: #2b2c31;
    }

    main .containerAviso a i {
        color: white;
        margin-left: 3%;
        padding: 0%;
    }

    main .containerAviso a:hover i {
        margin-left: 5%;
    }

    main .containerAviso .headerContainerAviso {
        display: flex;
        padding: 8%;
        align-items: center;
        justify-content: center;
        width: 100%;
        background-color: #c5225e;
        text-align: center;
        margin-bottom: 8%;
        border-top-left-radius: 0.6rem;
        border-top-right-radius: 0.6rem;
    }

    main .containerAviso .headerContainerAviso i {
        color: white;
        font-size: 1.5em;
        margin-bottom: 0;
        margin-right: 3%;
        padding: 0%;
    }

    main .containerAviso .headerContainerAviso h1 {
        color: white;
        font-size: 1.5em;
        margin-bottom: 0;
        padding: 0%;
        margin-top: 0;
        text-align: center;
    }

    .destaque {
        color: #1d90f8;
    }
</style>

<body>
    <main>
        <ul class="circles">
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
        </ul>
        <div class="containerAviso">
            <div class="headerContainerAviso">
                <i class="fa-solid fa-circle-exclamation"></i>
                <h1>Ops! Algo deu errado.</h1>
            </div>
            <h1>${name}</h1>
            <p>${error}</p>
            <img id="img" src="${iconURL}"/>
            <a href="https://discord.com/channels/${id}/">Voltar para o servidor <i
                    class="fa-solid fa-arrow-right"></i></a>
        </div>
    </main>
    <script src="${iconURL}"
        integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
        crossorigin="anonymous"></script>
    <script src="https://unpkg.com/scrollreveal"></script>
    <script>
           document.addEventListener('contextmenu', function (event) {
            event.preventDefault();
        });
        document.addEventListener('keydown', function (event) {
          
            if (event.key === 'F12' || (event.ctrlKey && event.shiftKey && event.key === 'I') || (event.ctrlKey && event.shiftKey && event.key === 'C') ) {
                event.preventDefault(); 
            }
        });
        document.addEventListener("DOMContentLoaded", function () {
            var containerAviso = document.querySelector(".containerAviso");
            var imgUser = document.getElementById("img")
            imgUser.style.transition = "rotate 0.3s ease-in-out"
            containerAviso.style.transition = "opacity 1.5s ease-in-out, transform 0.5s ease-in-out";

            function showContainer() {
                containerAviso.style.opacity = "1";
            }

            function scaleContainer(){
                containerAviso.style.transform = "scale(1)"
            }

            function showImg() {
                imgUser.style.rotate = "0deg"
            }

            setTimeout(showContainer, 1000);
            setTimeout(scaleContainer, 1200)
            setTimeout(showImg, 1200)
        });
    </script>
</body>

</html>`


return code
}

export async function verifyPage({ id, user }) {

    const iconURL = servers.get(`${id}.iconURL`)
    const name = servers.get(`${id}.name`)

    const code = `
    <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name}</title>
    <link rel="icon" href="${iconURL}" type="image/x-icon">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
</head>
<style>
    * {
        border: none;
        box-shadow: none;
        box-sizing: border-box;
        font-style: normal;
        margin: 0;
        transition: all 0.2s ease-in-out;
        text-decoration: none;
        letter-spacing: 0.5px;
        resize: none;
        outline: none;
        border: 0;
        scroll-behavior: smooth;
    }

    main {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 1%;
        background-color: #0b0e13;
    }

    main .circles {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        overflow: hidden;
        z-index: 0;
    }

    main .circles li {
        position: absolute;
        display: block;
        background-color: #12171f9b;;
        width: 20px;
        height: 20px;
        list-style: none;
        border-radius: 10%;
        bottom: -150px;
        animation: animate 25s linear infinite;
    }

    main .circles li:nth-child(1) {
        left: 25%;
        width: 80px;
        height: 80px;
        animation-delay: 0s;
    }

    main .circles li:nth-child(2) {
        left: 10%;
        width: 30px;
        height: 30px;
        animation-delay: 2s;
        animation-duration: 12s;
    }

    main .circles li:nth-child(3) {
        left: 70%;
        width: 30px;
        height: 30px;
        animation-delay: 4s;
        animation-duration: 12s;
    }

    main .circles li:nth-child(4) {
        left: 40%;
        width: 60px;
        height: 60px;
        animation-delay: 0s;
        animation-duration: 18s;
    }

    main .circles li:nth-child(5) {
        left: 65%;
        width: 30px;
        height: 30px;
        animation-delay: 0s;
    }

    main .circles li:nth-child(6) {
        left: 75%;
        width: 110px;
        height: 110px;
        animation-delay: 3s;
    }

    main .circles li:nth-child(7) {
        left: 35%;
        width: 150px;
        height: 150px;
        animation-delay: 7s;
    }

    main .circles li:nth-child(8) {
        left: 50%;
        width: 35px;
        height: 35px;
        animation-delay: 15s;
        animation-duration: 45s;
    }

    main .circles li:nth-child(9) {
        left: 20%;
        width: 25px;
        height: 25px;
        animation-delay: 2s;
        animation-duration: 35s;
    }

    main .circles li:nth-child(10) {
        left: 85%;
        width: 150px;
        height: 150px;
        animation-delay: 0s;
        animation-duration: 11s;
    }

    @keyframes animate {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
            border-radius: 0;
        }

        100% {
            transform: translateY(-1000px) rotate(720deg);
            opacity: 0;
            border-radius: 50%;
        }
    }

    main .containerAviso {
        opacity: 0;
        display: flex;
        min-width: 20rem;
        width: 26rem;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        background-color: #191a1d;
        border-radius: 0.6rem;
        filter: drop-shadow(0px 0px 50px rgba(0, 0, 0, 0.219));
        transform: scale(0.9);
    }

    main .containerAviso h1 {
        font-size: 1.8em;
        color: white;
        padding: 2%;

    }

    main .containerAviso p {
        color: rgb(172, 172, 172);
        text-align: center;
        padding: 2%;

    }

    main .containerAviso img {
        height: 8em;
        width: 8em;
        border-radius: 100%;
        margin-bottom: 8%;
        padding: 2%;
        filter: drop-shadow(0px 0px 10px rgba(0, 0, 0, 0.219));
        rotate: 50deg;
    }

    main .containerAviso a {
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        width: 90%;
        margin: 5%;
        text-align: center;
        padding: 3%;
        background-color: #32343b;
        border-radius: 0.6rem;
        color: white;
    }

    main .containerAviso a:hover {
        background-color: #2b2c31;
    }

    main .containerAviso a i {
        color: white;
        margin-left: 3%;
        padding: 0%;
    }

    main .containerAviso a:hover i {
        margin-left: 5%;
    }

    main .containerAviso .headerContainerAviso {
        display: flex;
        padding: 8%;
        align-items: center;
        justify-content: center;
        width: 100%;
        background-color: #22c55e;
        text-align: center;
        margin-bottom: 8%;
        border-top-left-radius: 0.6rem;
        border-top-right-radius: 0.6rem;
    }

    main .containerAviso .headerContainerAviso i {
        color: white;
        font-size: 1.5em;
        margin-bottom: 0;
        margin-right: 3%;
        padding: 0%;
    }

    main .containerAviso .headerContainerAviso h1 {
        color: white;
        font-size: 1.5em;
        margin-bottom: 0;
        padding: 0%;
        margin-top: 0;
        text-align: center;
    }

    .destaque {
        color: #1d90f8;
    }
</style>

<body>
    <main>
        <ul class="circles">
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
        </ul>
        <div class="containerAviso">
            <div class="headerContainerAviso">
                <i class="fa-solid fa-circle-check"></i>
                <h1>Verificado</h1>
            </div>
            <h1>${name}</h1>
            <p>Parabéns <span class="destaque">${user}</span>, você foi verificado com sucesso!</p>
            <img id="img" src="${iconURL}" />
            <a href="https://discord.com/channels/${id}/">Voltar para o servidor <i
                    class="fa-solid fa-arrow-right"></i></a>
        </div>
    </main>
    <script src="${iconURL}"
        integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
        crossorigin="anonymous"></script>
    <script src="https://unpkg.com/scrollreveal"></script>
    <script>
      document.addEventListener('contextmenu', function (event) {
            event.preventDefault();
        });
        document.addEventListener('keydown', function (event) {
          
            if (event.key === 'F12' || (event.ctrlKey && event.shiftKey && event.key === 'I') || (event.ctrlKey && event.shiftKey && event.key === 'C') ) {
                event.preventDefault(); 
            }
        });
        document.addEventListener("DOMContentLoaded", function () {
            var containerAviso = document.querySelector(".containerAviso");
            var imgUser = document.getElementById("img")
            imgUser.style.transition = "rotate 0.3s ease-in-out"
            containerAviso.style.transition = "opacity 1.5s ease-in-out, transform 0.5s ease-in-out";

            function showContainer() {
                containerAviso.style.opacity = "1";
            }

            function scaleContainer(){
                containerAviso.style.transform = "scale(1)"
            }

            function showImg() {
                imgUser.style.rotate = "0deg"
            }

            setTimeout(showContainer, 1000);
            setTimeout(scaleContainer, 1200)
            setTimeout(showImg, 1200)
        });
    </script>
</body>

</html>`



return code

}