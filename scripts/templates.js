//  LICENSE Templates

const flaskTemplate = `
from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello_world():
   return 'Hello World’

if __name__ == '__main__':
   app.run()`;


// const envTemp = ``;
// const changelogTemplate = ``;


const dockerStartScript = `
#!/bin/sh
docker run -d -p 5000:5000 my-flask-app
`;

const routesPy = 
`from flask import Flask, render_template, request, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime


app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///test.db'
db = SQLAlchemy(app)

class Todo(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.String(200), nullable=False)
    date_created = db.Column(db.DateTime, default=datetime.utcnow)
    def __repr__(self):
        return '<Task %r>' % self.id


@app.route('/', methods=['POST', 'GET'])
def index():
    if request.method == 'POST':
        task_content = request.form['content']
        new_task = Todo(content=task_content)
        try:
            db.session.add(new_task)
            db.session.commit()
            return redirect('/')
        except:
            return 'There was an issue adding your task'
    else:
        tasks = Todo.query.order_by(Todo.date_created).all()
        return render_template('index.html', tasks=tasks)

@app.route('/delete/<int:id>')
def delete(id):
    task_to_delete = Todo.query.get_or_404(id)
    try:
        db.session.delete(task_to_delete)
        db.session.commit()
        return redirect('/')
    except:
        return 'There was a problem deleting that task'

@app.route('/update/<int:id>', methods=['GET', 'POST'])
def update(id):
    task = Todo.query.get_or_404(id)
    if request.method == 'POST':
        task.content = request.form['content']
        try:
            db.session.commit()
            return redirect('/')
        except:
            return 'There was an issue updating your task'
    else:
        return render_template('update.html', task=task)


if __name__ == "__main__":
    app.run(debug=True)`;
   

const initHelp =
  "# This file has many functions, but for our purposes it tells the Python interpreter that this directory is a package directory. You can set up this __init__.py file in a way that enables you to import classes and methods from the package as a whole";

const projectNamePyHelp =
  "# All your our project starts here. Blueprints, extensions, commands and all other fancy stuff will be defined in their own modules. But all those components will be hooked up together here.";

const readmeContent = 
  `# Nome do Projeto
  
  Breve descrição do projeto.
  
  ## Sumário
  
  - [Arquitetura](#arquitetura)
  - [Instalação](#instalação)
  - [Executando o Projeto](#executando-o-projeto)
    - [Com Docker](#com-docker)
    - [Sem Docker](#sem-docker)
    - [Usando o Insomnia](#usando-o-insomnia)
  - [Variáveis de Ambiente](#variáveis-de-ambiente)
  - [Arquivo de Execução do Projeto](#arquivo-de-execução-do-projeto)
  - [Integração Contínua](#integração-contínua)
  - [Contribuidores](#contribuidores)
  - [Licença](#licença)
  
  ## Arquitetura
  
  Descrição da arquitetura do projeto.
  
  ## Instalação
  
  Instruções para instalar as dependências do projeto e configurar o ambiente.
  
  ## Executando o Projeto
  
  Instruções para executar o projeto localmente.
  
  ### Com Docker
  
  Instruções para executar o projeto com o Docker.
  
  ### Sem Docker
  
  Instruções para executar o projeto sem o Docker.
  
  ### Usando o Insomnia
  
  Instruções para importar as configurações do Insomnia e testar os endpoints da API.
  
  ## Variáveis de Ambiente
  
  Descrição das variáveis de ambiente utilizadas no projeto.
  
  ## Arquivo de Execução do Projeto
  
  Descrição do arquivo de execução do projeto e como utilizá-lo.
  
  ## Integração Contínua
  
  Descrição da integração contínua utilizada no projeto.
  
  ## Contribuidores
  
  Lista de contribuidores do projeto.
  
  ## Licença
  
  Este projeto está licenciado sob a Licença MIT - consulte o arquivo LICENSE para obter detalhes.`;  

const dockerIgnoreContent = `
# Arquivos a serem ignorados durante a construção da imagem Docker
.vscode
__pycache__
*.pyc
*.pyo
*.pyd
*.egg-info
venv
node_modules`

const gitIgnoreContent = `
# Byte-compiled / optimized / DLL files
__pycache__/
*.py[cod]
*$py.class

# C extensions
*.so

# Distribution / packaging
.Python
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
share/python-wheels/
*.egg-info/
.installed.cfg
*.egg
MANIFEST

# PyInstaller
#  Usually these files are written by a python script from a template
#  before PyInstaller builds the exe, so as to inject date/other infos into it.
*.manifest
*.spec

# Installer logs
pip-log.txt
pip-delete-this-directory.txt

# Unit test / coverage reports
htmlcov/
.tox/
.nox/
.coverage
.coverage.*
.cache
nosetests.xml
coverage.xml
*.cover
*.py,cover
.hypothesis/
.pytest_cache/
cover/

# Translations
*.mo
*.pot

# Django stuff:
*.log
local_settings.py
db.sqlite3
db.sqlite3-journal

# Flask stuff:
instance/
.webassets-cache

# Scrapy stuff:
.scrapy

# Sphinx documentation
docs/_build/

# PyBuilder
.pybuilder/
target/

# Jupyter Notebook
.ipynb_checkpoints

# IPython
profile_default/
ipython_config.py

# pyenv
#   For a library or package, you might want to ignore these files since the code is
#   intended to run in multiple environments; otherwise, check them in:
# .python-version

# pipenv
#   According to pypa/pipenv#598, it is recommended to include Pipfile.lock in version control.
#   However, in case of collaboration, if having platform-specific dependencies or dependencies
#   having no cross-platform support, pipenv may install dependencies that don't work, or not
#   install all needed dependencies.
#Pipfile.lock

# PEP 582; used by e.g. github.com/David-OConnor/pyflow
__pypackages__/

# Celery stuff
celerybeat-schedule
celerybeat.pid

# SageMath parsed files
*.sage.py

# Environments
.env
.venv
env/
venv/
ENV/
env.bak/
venv.bak/

# Spyder project settings
.spyderproject
.spyproject

# Rope project settings
.ropeproject

# mkdocs documentation
/site

# mypy
.mypy_cache/
.dmypy.json
dmypy.json

# Pyre type checker
.pyre/

# pytype static type analyzer
.pytype/

# Cython debug symbols
cython_debug/
# Vs-Code
.vscode`;

// agora um arquivo para o Docker ignorar

module.exports = {
  flaskTemplate,
  readmeContent,
  dockerStartScript,
  dockerIgnoreContent,
  routesPy,
  initHelp,
  // envTemplate,
  // changelogTemplate,
  projectNamePyHelp,
  gitIgnoreContent,
};
