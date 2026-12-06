import { obfuscate } from "../functions/obfuscator.js"

export async function notFoundPage() {
    const code = `
    <!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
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
            color: white;
            font-size: 10rem;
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
            background-color: #12171f9b;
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
    </style>
</head>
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
        <div>404</div>
    </main>
     <script>
         document.addEventListener('contextmenu', function (event) {
            event.preventDefault();
        });
        document.addEventListener('keydown', function (event) {
          
            if (event.key === 'F12' || (event.ctrlKey && event.shiftKey && event.key === 'I') || (event.ctrlKey && event.shiftKey && event.key === 'C') ) {
                event.preventDefault(); 
            }
        });
    </script>
</body>
</html>
`


return code
}