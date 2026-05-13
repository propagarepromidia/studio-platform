# Studio Nexus — Setup Guide

## Stack
Next.js 15 · TypeScript · TailwindCSS · Shadcn/UI · Framer Motion · Supabase · Prisma · Stripe

---

## 1. Instalação no VSCode

```bash
# Clone / abra a pasta no VSCode
cd studio-platform

# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.example .env.local
```

---

## 2. Configurar Supabase

1. Acesse [supabase.com](https://supabase.com) → **New Project**
2. Defina nome, senha do banco e região (South America)
3. Vá em **Project Settings → API**:
   - Copie `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - Copie `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Copie `service_role` → `SUPABASE_SERVICE_ROLE_KEY`
4. Vá em **Project Settings → Database → Connection String**:
   - Mode: **Transaction** → `DATABASE_URL`
   - Mode: **Session** → `DIRECT_URL`
5. Habilite **Email Auth** em Authentication → Providers

---

## 3. Configurar Banco de Dados (Prisma)

```bash
# Gerar o cliente Prisma
npx prisma generate

# Aplicar o schema no banco
npx prisma db push

# Popular com dados de demonstração
npm run db:seed

# (opcional) Abrir Prisma Studio
npm run db:studio
```

---

## 4. Configurar Stripe

1. Acesse [dashboard.stripe.com](https://dashboard.stripe.com)
2. Vá em **Developers → API Keys**:
   - Copie `Publishable key` → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - Copie `Secret key` → `STRIPE_SECRET_KEY`
3. Para webhooks locais, instale o Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```
4. Copie o `webhook signing secret` → `STRIPE_WEBHOOK_SECRET`

---

## 5. Rodar em Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000)

---

## 6. Instalar Shadcn/UI (componentes adicionais)

```bash
npx shadcn@latest init
# Responda: Dark, yes, @/*

# Instalar componentes necessários
npx shadcn@latest add button card dialog select tabs accordion
```

---

## 7. Deploy na Vercel

### Opção A — Via GitHub (recomendado)
1. Push para GitHub
2. Acesse [vercel.com](https://vercel.com) → **New Project**
3. Importe o repositório
4. Adicione todas as variáveis do `.env.local` nas **Environment Variables**
5. Deploy automático a cada push

### Opção B — Via CLI
```bash
npm i -g vercel
vercel --prod
```

### Configurar Webhook Stripe em Produção
1. Stripe Dashboard → **Developers → Webhooks → Add endpoint**
2. URL: `https://seu-dominio.vercel.app/api/webhooks/stripe`
3. Eventos: `checkout.session.completed`, `checkout.session.expired`, `charge.refunded`
4. Copie o Signing Secret → `STRIPE_WEBHOOK_SECRET` na Vercel

---

## 8. Estrutura do Projeto

```
studio-platform/
├── app/
│   ├── (auth)/login/          # Página de login
│   ├── (auth)/register/       # Cadastro
│   ├── (admin)/dashboard/     # Dashboard admin
│   ├── (client)/dashboard/    # Portal do cliente
│   ├── api/
│   │   ├── availability/      # API de horários disponíveis
│   │   ├── stripe/checkout/   # Criar sessão de pagamento
│   │   └── webhooks/stripe/   # Webhook do Stripe
│   ├── book/                  # Sistema de agendamento
│   ├── booking/success/       # Confirmação pós-pagamento
│   ├── globals.css            # Estilos globais
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Landing page
├── components/
│   ├── admin/                 # Dashboard administrativo
│   ├── booking/               # Wizard de agendamento
│   ├── client/                # Portal do cliente
│   ├── landing/               # Seções da landing page
│   ├── layout/                # Navbar
│   ├── shared/                # ThemeProvider
│   └── ui/                    # Componentes base (Shadcn)
├── hooks/                     # Custom hooks
├── lib/
│   ├── prisma.ts              # Cliente Prisma
│   ├── stripe.ts              # Cliente Stripe
│   ├── supabase/client.ts     # Supabase browser
│   ├── supabase/server.ts     # Supabase server
│   └── utils.ts               # Utilitários
├── prisma/
│   ├── schema.prisma          # Schema completo do banco
│   └── seed.ts                # Dados de demonstração
├── types/index.ts             # TypeScript types
├── middleware.ts              # Auth middleware
└── .env.example               # Template de variáveis
```

---

## 9. Fluxo de Agendamento (automatizado)

```
Cliente → /book
  → Escolhe serviço (ServiceSelector)
  → Escolhe data/hora (DateTimeSelector → GET /api/availability)
  → Preenche detalhes (BookingDetails)
  → Dados pessoais (BookingConfirmation → POST /api/stripe/checkout)
  → Redireciona para Stripe Checkout
  → Pagamento aprovado → Webhook → booking.status = CONFIRMED
  → Redireciona para /booking/success
  → Notificação criada no banco
```

---

## 10. Credenciais de Demo

Após o seed, use o cupom `NEXUS20` para 20% de desconto.

Para acessar o admin, crie um usuário no Supabase Auth e atualize o `role` para `ADMIN`:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'seu@email.com';
```
