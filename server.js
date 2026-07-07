const { name } = require('ejs');
const express = require('express');
const morgan = require('morgan')

const app = express();
const path = require('path')

app.use(morgan("dev"));

app.use(express.static(path.join(__dirname, "public")))

const skills = [
  {
    id: 1,
    name: 'HTML',
    category: 'Frontend',
    level: 'Beginner',
    description: 'I can use semantic HTML to structure a web page.'
  },
  {
    id: 2,
    name: 'CSS',
    category: 'Frontend',
    level: 'Beginner',
    description: 'I can style pages using selectors, colors, spacing, and layout.'
  },
  {
    id: 3,
    name: 'JavaScript',
    category: 'Programming',
    level: 'Beginner',
    description: 'I can use variables, functions, conditionals, loops, arrays, and objects.'
  },
  {
    id: 4,
    name: 'DOM Manipulation',
    category: 'Frontend',
    level: 'Beginner',
    description: 'I can select elements and respond to user events.'
  },
  {
    id: 5,
    name: 'Express',
    category: 'Backend',
    level: 'Learning',
    description: 'I can create server routes and send responses to the browser.'
  },
  {
    id: 6,
    name: 'EJS',
    category: 'Backend',
    level: 'Learning',
    description: 'I can render dynamic HTML pages using server data.'
  },
    {
    id: 7,
    name: 'ERP operations',
    category: 'Business',
    level: 'Advanced',
    description: 'Strong understanding of how information systems support business operations and decision-making.'
  },
  {
    id:8,
     name: 'Cloud Computing',
    category: 'Infrastructure',
    level: 'Intermediate',
    description: 'Experience working with cloud platforms, virtual machines, networking, and cloud-based deployments.'
  },
  {
    id: 9,
    name: 'Network Infrastructure',
    category: 'Infrastructure',
    level: 'Intermediate',
    description: 'Knowledge of networking concepts, server deployment, virtualization, and basic network security.'
  }
];
const projects = [
  {
    id: 1,
    image: 'css/images/gameplay1.png',
    title: 'Game Project',
    description: 'A browser-based game built with HTML, CSS, and JavaScript.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Interactive buttons',
      'Score tracking',
      'Win or lose message'
    ],
    status: 'Completed',
    reflection: 'This project helped me practice DOM manipulation and event listeners.'
  },
  {
    id: 2,
    title: 'XO Game',
    image: '/images/screenshot.png',
    description: 'A two-player Tic Tac Toe game where users take turns placing X and O.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Player turns',
      'Win condition checking',
      'Reset button'
    ],
    status: 'Completed',
    reflection: 'This project helped me understand arrays, indexes, and game logic.'
  },
  {
    id: 3,
    title: 'Rock Paper Scissors',
    description: 'A game where the player competes against the computer.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Random computer choice',
      'Player choice buttons',
      'Round result display'
    ],
    status: 'Completed',
    reflection: 'This project helped me practice conditionals and functions.'
  },
    {
    id: 4,
    title: 'Intelligent Framework System',
    image: '/images/intelligent-framework.png',
    description: 'A final-year project that integrated AI capabilities into the Odoo ERP system using cloud infrastructure and workflow automation.',
    technologies: ['Odoo', 'Azure', 'Docker', 'PostgreSQL', 'n8n', 'Ollama'],
    features: [
      'AI-powered ERP assistant',
      'Cloud-based deployment on Azure',
      'Workflow automation using n8n',
      'Database integration with PostgreSQL'
    ],
    status: 'Completed',
    reflection: 'This project strengthened my knowledge of cloud infrastructure, ERP systems, automation, and AI integration.'
  },
  {
    id: 5,
    title: 'AWS Cloud Infrastructure Lab',
    description: 'Built a secure cloud environment using Amazon Web Services following cloud architecture best practices.',
    technologies: ['AWS', 'EC2', 'RDS', 'VPC'],
    features: [
      'Custom Virtual Private Cloud (VPC)',
      'Public and private subnets',
      'Application Load Balancer',
      'Relational Database Service (RDS)'
    ],
    status: 'Completed',
    reflection: 'This project gave me practical experience designing scalable and secure cloud infrastructure.'
  }

];

app.get('/home', function(req,res){
res.render('home.ejs',{
    title: 'home page',
})
})
app.get('/skills', function(req,res){
    res.render('skills.ejs',{
        skills: skills
        })
    })
app.get('/projects', function(req,res){
    res.render('projects.ejs',{
        projects: projects
        })
    })
app.get('/projects/:projectId', function(req, res) {
  const projectId = Number(req.params.projectId)

  const project = projects.find(function(element) {
    return element.id === projectId
  })

  res.render('projects-show.ejs', {
    project: project
  })
})
app.listen(3000, function(){
  console.log('Server is running on port 3000 twin');
});