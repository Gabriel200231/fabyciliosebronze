# Instruções para Backup no GitHub

## Passo a Passo

### 1. Criar Repositório no GitHub
1. Acesse [github.com](https://github.com)
2. Clique em "New repository"
3. Nome: `fabiana-site`
4. Descrição: "Site da Fabiana - Especialista em Cílios e Bronze"
5. Marque como "Public" ou "Private"
6. Clique em "Create repository"

### 2. Configurar Git Local
```bash
# Navegar para o diretório do projeto
cd "C:\Users\richa\OneDrive\Área de Trabalho\Fabiana Site"

# Inicializar Git
git init

# Adicionar arquivos
git add .

# Fazer commit
git commit -m "Commit inicial do projeto Fabiana Site"

# Adicionar repositório remoto (substitua SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/fabiana-site.git

# Enviar para GitHub
git push -u origin main
```

### 3. Arquivos Incluídos
- ✅ index.html
- ✅ styles.css  
- ✅ script.js
- ✅ fabiana.jpg
- ✅ fabiana-2.jpg
- ✅ cilios foto.jpg
- ✅ cilios-2-foto.png
- ✅ bronze-video.mp4
- ✅ depoimento-faby.mp4
- ✅ README.md

### 4. Verificação
Após o push, verifique se todos os arquivos aparecem no repositório GitHub.

## Comandos de Emergência

Se algo der errado:
```bash
# Verificar status
git status

# Ver logs
git log --oneline

# Resetar se necessário
git reset --hard HEAD~1
```

## Próximos Passos

1. Configure o GitHub Pages para hospedar o site
2. Adicione um domínio personalizado se desejar
3. Configure webhooks para deploy automático
