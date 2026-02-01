let inputTask = document.getElementById('inputTask'); 
let btnTask = document.getElementById('btnTask');
let taskArea = document.getElementById('mainAreaLista');
let counter = 0;

    function addTask() {
        let conteudoLista = inputTask.value;
        

        
        if ((conteudoLista!== null) && (conteudoLista!== undefined)&& (conteudoLista!=="") ) {
        counter++;    
        let novoItem = ` <section class="item" id="`+counter+`">
            <div class="iconeLista" onclick="marcar(`+counter+`)">               
             </div>
            <div class="itemLista" onclick="marcar(`+counter+`)">
                <p>`+conteudoLista+`</p>
             </div>
            <div class="deleteLista" onclick="deletar(`+counter+`)">
             </div>
        </section>`
            taskArea.innerHTML += novoItem;
            inputTask.value = "";
            inputTask.focus();

        }  
    } 

    function deletar(id) {
        let task = document.getElementById(id);
        task.remove();
    }

    function marcar(id) {
        let tarefa = document.getElementById(id)
        tarefa.classList.toggle("ok");     
    }   


