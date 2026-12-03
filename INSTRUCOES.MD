# 📋 INSTRUÇÕES DE INSTALAÇÃO - CM Financeiro

## 1️⃣ DEPLOY DO WEBHOOK NO VERCEL (Grátis)

### Criar conta no Vercel:
1. Acesse: https://vercel.com/signup
2. Escolha "Continue with GitHub"
3. Autorize o Vercel a acessar seus repositórios

### Fazer deploy:
1. No painel do Vercel, clique em "Add New Project"
2. Clique em "Import" ao lado do repositório `cm-financeiro`
3. Configure as variáveis de ambiente (ver seção abaixo)
4. Clique em "Deploy"
5. Aguarde 1-2 minutos
6. **COPIE A URL** que aparecer (ex: `https://cm-financeiro.vercel.app`)

---

## 2️⃣ VARIÁVEIS DE AMBIENTE NO VERCEL

Você precisa configurar as credenciais do Firebase Admin SDK.

### Como pegar as credenciais:

1. Acesse: https://console.firebase.google.com
2. Abra seu projeto `financeiro-motorista-ec674`
3. Vá em **Configurações do projeto** (ícone engrenagem)
4. Aba **"Contas de serviço"**
5. Clique em **"Gerar nova chave privada"**
6. Baixe o arquivo JSON

### Adicionar no Vercel:

1. No painel do Vercel, vá em **Settings** do projeto
2. Clique em **Environment Variables**
3. Adicione as seguintes variáveis (pegue do JSON baixado):


4. Clique em "Save" em cada uma
5. Faça **Redeploy** do projeto (botão "Redeploy" no topo)

---

## 3️⃣ CONFIGURAR WEBHOOK NO MERCADO PAGO

1. Acesse: https://www.mercadopago.com.br/developers/panel/app
2. Clique na sua aplicação **"CM Financeiro"**
3. No menu lateral, clique em **"Webhooks"**
4. Clique em **"Configurar notificações"**
5. No campo **URL de produção**, cole:

(troque `SEU-PROJETO` pela URL do Vercel que você copiou)
6. Marque apenas: **☑️ Pagamentos**
7. Clique em **"Salvar"**

---

## 4️⃣ TESTAR O SISTEMA

### Teste com pagamento de verdade:

1. Abra o app: `index.html`
2. Faça login com Google
3. Clique em "Começar teste grátis"
4. Use por 2 dias
5. Quando acabar o teste, clique em "Assinar agora"
6. Faça um pagamento de R$ 15,00 com seu próprio cartão
7. Aguarde 10 segundos
8. Recarregue a página
9. Acesso deve estar liberado por 30 dias

### Verificar se funcionou:

1. Acesse: https://SEU-PROJETO.vercel.app/
2. Deve aparecer: `{"status":"Webhook CM Financeiro online","timestamp":"..."}`
3. Se aparecer, está funcionando!

---

## 5️⃣ COLOCAR O APP NO AR

### Hospedar o index.html:

**OPÇÃO 1 - Firebase Hosting (Recomendado):**
1. Instale o Firebase CLI: `npm install -g firebase-tools`
2. Faça login: `firebase login`
3. Inicie: `firebase init hosting`
4. Escolha o projeto: `financeiro-motorista-ec674`
5. Public directory: `.` (apenas um ponto)
6. Single-page app: `No`
7. Coloque o `index.html` na pasta
8. Deploy: `firebase deploy --only hosting`
9. URL do app: `https://financeiro-motorista-ec674.web.app`

**OPÇÃO 2 - Vercel (Mais simples):**
1. Crie um novo repositório só com o `index.html`
2. Faça deploy no Vercel
3. Pronto!

**OPÇÃO 3 - GitHub Pages (Grátis):**
1. No repositório, vá em Settings → Pages
2. Source: Deploy from branch
3. Branch: main
4. Pasta: / (root)
5. Save
6. URL: `https://SEU-USUARIO.github.io/cm-financeiro/`

---

## 6️⃣ RESET MENSAL (DIA 1º)

Configure um CRON job gratuito pra chamar o reset todo dia 1º:

### Usando cron-job.org (gratuito):

1. Acesse: https://cron-job.org/en/
2. Crie conta gratuita
3. Create cronjob
4. Title: Reset CM Financeiro
5. URL: `https://SEU-PROJETO.vercel.app/reset-mensal`
6. Schedule: `0 0 1 * *` (todo dia 1º às 00:00)
7. Save

---

## 7️⃣ CHECKLIST FINAL

Antes de lançar, verifique:

- ☑️ Webhook no Vercel rodando
- ☑️ Variáveis de ambiente configuradas
- ☑️ Webhook configurado no Mercado Pago
- ☑️ Pagamento teste funcionou
- ☑️ App hospedado (Firebase/Vercel/GitHub Pages)
- ☑️ CRON job do reset configurado
- ☑️ Testou indicação (cria 2 contas e indica uma pela outra)

---

## 🚀 PRONTO! SISTEMA FUNCIONANDO 100% AUTOMÁTICO

Qualquer dúvida, consulte a documentação:
- Mercado Pago: https://www.mercadopago.com.br/developers/pt/docs
- Firebase: https://firebase.google.com/docs
- Vercel: https://vercel.com/docs
