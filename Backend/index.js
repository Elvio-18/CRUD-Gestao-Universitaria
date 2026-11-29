import express from "express"
import cors from "cors"

const app=express()

// confguração dos middlewares
app.use(cors());
app.use(express.json());

// Array de dados e entrada de memória

let alunos =[
    {id:1 , nome: "Elvio", curso:"Sistemas de Informação"},
    {id:2, nome:"Maria", curso:"ADS"}
];

let cursos=[
    {id:1, nome:"Sistemas de Informação", duracao:"4 anos"},
    {id:2, nome:"ADS", duracao:"2.5 anos"}
]

let professores=[
    {id:1, nome:"Larissa", area:"Desenvolvimento Web"},
    {id:2, nome:"Ronaldo", area:"Front-end Frameworks"}
]

// Configuração das rotas(alunos)
app.get('/alunos', (req,res)=>{
    res.json(alunos)
})

app.get('/alunos/:id', (req,res)=>{
    const id=Number(req.params.id);
    const aluno = alunos.find(a=>a.id ===id);
    if (!aluno) return req.status(404).json({mensagem: "Aluno não encontrado"});
    res.json(aluno)
} );

app.post('/alunos', (req,res) =>{
    const{nome, curso}=req.body;
    const novoAluno={
        id:alunos.length > 0 ? alunos[alunos.length -1].id +1:1,
        nome,
        curso
    };
    alunos.push(novoAluno);
    res.status(201).json(novoAluno);
})

app.put('/alunos/:id', (req,res) =>{
    const id= Number(req.params.id);
    const{nome, curso}=req.body;
    const aluno= alunos.find(a => a.id === id);
    if (!aluno) return res.status(404).json({mensagem:"Aluno nõ encontrado"});
    if(nome) aluno.nome = nome;
    if(curso) aluno.curso =curso.
    res.json(aluno)
})


app.delete('/alunos/:id', (req,res)=>{
    const id=Number(req.params.id);
    const index= alunos.findIndex(a=> a.id ===id);
    if  (index ===-1) return res.status(404).json({mensagem: "Aluno não encontrado"})
    alunos.splice(index, 1)
    res.json({mensagem:"Aluno removido com sucesso"})
})


// Rotas dos cursos(Método HTTP)

app.get('/cursos', (req, res)=> {
    res.json(cursos);
})

app.get('/cursos/:id', (req,res) =>{
    const id=Number(req.params.id);
    const curso = cursos.find(c=> c.id ===id);
    if (!curso) return res.status(404).json({mensagem:"Curso não encontrado"})
    res.json(curso);
})

app.post('/cursos', (req,res) =>{
    const{nome, duracao }= req.body;
    const novoCurso={
        id: cursos.length > 0 ?cursos[cursos.length -1].id +1: 1,
        nome,
        duracao
    };
    cursos.push(novoCurso);
    res.status(201).json(novoCurso)
})

// configuração das rotas para professores

app.get('/professores', (req,res) =>{
    res.json(professores);
})
app.get('/professores', (req,res) =>{
    const id = Number(req.params.id);
    const professor= professores.find(p=> p.id ===id);
    if(!professor)  return res.status(404).json({mensagem:"Professor não encontrado"})
    res.json(professor)
})

app.post('/professores', (req,res)=>{
    const{nome, area}= req.body;
    const novoProfessor={
        id: professores.length > 0 ? professores[professores.length -1].id +1:1,
        nome,
        area
    };
    professores.push(novoProfessor);
    res.status(201).json(novoProfessor)
});

// Iicialização do servidor

app.listen(3001, () =>{
    console.log('Servidor rodando em http://localhost:3001');
});