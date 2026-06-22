const jogos = [

{
    nome:"Guitar Hero",
    id:"745861471",
    link:"https://scratch.mit.edu/projects/745861471/fullscreen/"
},


{nome:"Pokemon Infinite Fusion",id:"1070193438",link:"https://scratch.mit.edu/projects/1070193438/fullscreen/"},
{nome:"Batman Joker's Maze",id:"1066982033",link:"https://scratch.mit.edu/projects/1066982033/fullscreen/"},
{nome:"Guitar Hero",id:"745861471",link:"https://scratch.mit.edu/projects/745861471/fullscreen/"},
{nome:"Sonic e Mario",id:"1070685533",link:"https://scratch.mit.edu/projects/1070685533/fullscreen/"},
{nome:"SpongBob Flight",id:"1073877425",link:"https://scratch.mit.edu/projects/1073877425/fullscreen/"},
{nome:"Angry Birds Hallowen",id:"1064392867",link:"https://scratch.mit.edu/projects/1064392867/fullscreen/"},
{nome:"Super Minecraft Jump",id:"1071826286",link:"https://scratch.mit.edu/projects/1071826286/fullscreen/"},
{nome:"Ghetto Heroes",id:"1070293458",link:"https://scratch.mit.edu/projects/1070293458/fullscreen/"},
{nome:"Dark Ness",id:"1073390686",link:"https://scratch.mit.edu/projects/1073390686/fullscreen/#"},
{nome:"Tetris",id:"1071804496",link:"https://scratch.mit.edu/projects/1071804496/fullscreen/"},
{nome:"Minecraft 2D",id:"1066994031",link:"https://scratch.mit.edu/projects/1066994031/fullscreen/"},
{nome:"Mortal Kombat",id:"1070549007",link:"https://scratch.mit.edu/projects/1070549007/fullscreen/"},
{nome:"Water Sort",id:"1067484457",link:"https://scratch.mit.edu/projects/1067484457/fullscreen/"},
{nome:"Zumbis Famintos",id:"1067544239",link:"https://scratch.mit.edu/projects/1067544239/fullscreen/"},
{nome:"Sonic 2",id:"1067830709",link:"https://scratch.mit.edu/projects/1067830709/fullscreen/"},
{nome:"Gênio Quiz",id:"1070681588",link:"https://scratch.mit.edu/projects/1070681588/fullscreen/"}

];

const lista = document.getElementById("listaJogos");

jogos.forEach(jogo => {

    lista.innerHTML += `
        <div class="card">

            <img
            src="https://uploads.scratch.mit.edu/get_image/project/${jogo.id}_480x360.png">

            <div class="info">

                <h3>${jogo.nome}</h3>

                <p>
                    Projeto desenvolvido no Scratch.
                </p>

                <a
                href="${jogo.link}"
                target="_blank">

                Jogar

                </a>

            </div>

        </div>
    `;
});