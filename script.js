// let menu = document.getElementById('menu');
// let logo = document.getElementById('logo');
// let avatar = document.getElementById('avatar');

// menu.addEventListener('click', function() {
//     clickMenu();
// });

(function() {
    const STORAGE_KEY = "fetec_turmas"
    const STORAGE_KEY_ALUNOS = "fetec_alunos"

    const ICONS ={
        
    }

    const seedTurmas = ()=>[
        {id: crypto.randomsUUID(), nome: "DS", serie: "2", divisao: "A"},
        {id: crypto.randomsUUID(), nome: "DS", serie: "2", divisao: "B"}
    ]

    const seedAluno=(turmas)=>[
        {id: crypto.randomUUID(), turmasID:turmas[0].id, nome:"Gabriel das Covesd", serie: turmas[0].serie, divisao: turmas[0].divisao},
        {id: crypto.randomUUID(), turmasID:turmas[1].id, nome:"Enzo das Covesd", serie: turmas[1].serie, divisao: turmas[0].divisao},
    ]

     function loadTurmas()
    {
        const raw = localStorage.getItem(STORAGE_KEY)
        if(!raw) return seedTurmas();

        try{
            const parsed = JSON.parse(raw)
            return Array.isArray(parsed)? parsed: seedTurmas();
        }
        catch(error)
        {
            return seedTurmas()
        }
    }

     function loadAlunos(turmas)
    {
        const raw = localStorage.getItem(STORAGE_KEY_ALUNOS)
        if(!raw) return seedAluno(turmas);

        try{
            const parsed = JSON.parse(raw)
            return Array.isArray(parsed)? parsed: seedAluno(turmas);
        }
        catch(error)
        {
            return seedAluno(turmas)
        }
    }


    function saveTurmas()
    {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(turmas))
    }

     function saveAlunos()
    {
        localStorage.setItem(STORAGE_KEY_ALUNOS, JSON.stringify(alunos))
    }


    let turmas = loadTurmas(alunos)
    let alunos = loadAlunos(turmas)
    let deleteTurmaId = null

    const turmaList = document.getElementById("turmaList")
    const emptyState = document.getElementById("emptyState")

    const btnMenu = document.getElementById("btnMenu")
    const btnAvatar = document.getElementById("btnAvatar")
    const avatarMenu = document.getElementById("avatarMenu")
    const sideMenu = document.getElementById("sideMenu")
    const sideMenuOverlay = document.getElementById("sideMenuOverlay")

    const modalOverlay = document.getElementById("modalOverlay")
    const modalTitle = document.getElementById("modalTitle")
    const modalForm = document.getElementById("turmaForm")
    const inputId = document.getElementById("turmaId")
    const inputNome = document.getElementById("inputNome")
    const inputSerie = document.getElementById("inputSerie")
    const inputDivisao = document.getElementById("inputDivisao")

    const btnAdd = document.getElementById("btnAdd")
    const btnCancel = document.getElementById("btnCancel")
    const btnModalClose = document.getElementById("btnModalClose")

    const deleteOverlay = document.getElementById("deleteOverlay")
    const deleteText = document.getElementById("deleteText")
    const btnConfirmDelete = document.getElementById("btnConfirmDelete")
    const btnCancelDelete = document.getElementById("btnCancelDelete")

    const alunosOverlay = document.getElementById("alunosOverlay")
    const alunosModalTitle = document.getElementById("alunosModalTitle")
    const alunosEmptyState = document.getElementById("alunosEmptyState")
    const btnAlunosClose = document.getElementById("btnAlunosClose")
    const btnAlunosFechar = document.getElementById("btnAlunosFechar")

    //render
    function renderTurmas()
    {
        turmaList.innerHTML = "";
        emptyState.hidden = turmas.length > 0;

        turmas.forEach((turma)=>{
            const li = document.createElement("li")
            li.className = "turma-item"
            li.dataset.id = turma.id;

            const name = document.createElement("span")
            name.className = "turma-name"
            name.textContent = `${turma.nome} - ${turma.serie}º ${turma.divisao}`

            const actions = document.createElement("div")
            actions.className = "turma-actions"
            actions.append(
                makeActionsBtn("alunos", "Alunos"),
                makeActionsBtn("editar", "Editar"),
                makeActionsBtn("excluir", "Excluir", "action-delete ")
            );

            li.append(name, actions)
            turmasList.appendChild(li)
        })
    }

    function makeActionsBtn(action, title, extraClass)
    {
        
    }

    renderTurmas();
})();