import { BarChart3, Briefcase, CalendarDays, FileText, FileUp, Gauge, LayoutDashboard, LayoutTemplate, LineChart, MessageSquareText, PenLine, Settings, ShieldCheck, UserRound, Users, type LucideIcon } from 'lucide-react';
export const PRODUTO = 'LinkedinPro', INICIO = '/dashboard', SITE = 'https://perfil.sysresearch.com.br', EMAIL = 'contato@estevamsouza.com.br';
export const TITULO = 'LinkedinPro: arrume o perfil antes da próxima vaga';
export const DESCRICAO = 'Veja o que falta no seu perfil do LinkedIn, compare o texto com cada vaga, escreva com ajuda da IA e acompanhe contatos, posts e candidaturas.';
export const FRASE_LOGIN = 'O perfil pronto antes de a vaga abrir.';
export const AVISO = 'O LinkedinPro é um projeto independente, sem vínculo com o LinkedIn. LinkedIn é marca da LinkedIn Corporation.';
export const ADMIN = '/dashboard/administracao';
export const MENU: { nome: string; itens: [string, string, LucideIcon][] }[] = [
  { nome: 'Perfil', itens: [['/dashboard', 'Visão geral', LayoutDashboard], ['/dashboard/diagnostico', 'Diagnóstico', Gauge], ['/dashboard/textos', 'Título e Sobre', PenLine], ['/dashboard/perfil', 'Meu perfil', UserRound], ['/dashboard/importar', 'Importar', FileUp]] },
  { nome: 'Currículo', itens: [['/dashboard/curriculos', 'Meus currículos', FileText], ['/dashboard/curriculos/modelos', 'Modelos', LayoutTemplate]] },
  { nome: 'Oportunidades', itens: [['/dashboard/vagas', 'Vagas', Briefcase], ['/dashboard/contatos', 'Contatos', Users], ['/dashboard/mensagens', 'Mensagens', MessageSquareText]] },
  { nome: 'Presença', itens: [['/dashboard/posts', 'Posts', CalendarDays], ['/dashboard/numeros', 'Números', LineChart], ['/dashboard/relatorio', 'Relatório', BarChart3]] },
  { nome: 'Ajustes', itens: [['/dashboard/conta', 'Minha conta', Settings], [ADMIN, 'Administração', ShieldCheck]] },
];
