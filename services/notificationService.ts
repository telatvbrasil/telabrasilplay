import type { PlatformUser } from '../context/UserListContext';

/**
 * A simulated service for sending notifications.
 * In a real application, this would use a backend service (like Nodemailer, SendGrid, etc.)
 * to dispatch actual emails.
 */
export const notificationService = {
  sendRegistrationConfirmation: (user: PlatformUser): void => {
    const userMessage = `Bem-vindo à Telabrasil play, ${user.username}! Seu cadastro foi realizado com sucesso. (E-mail de demonstração para ${user.email}).`;
    const adminMessage = `Novo cadastro na plataforma: [Usuário: ${user.username}, E-mail: ${user.email}]`;
    
    console.log(`[SIMULAÇÃO DE E-MAIL PARA USUÁRIO]: ${userMessage}`);
    console.log(`[SIMULAÇÃO DE E-MAIL PARA ADMIN]: ${adminMessage}`);
  },

  sendSubscriptionConfirmation: (user: PlatformUser, provisionalPassword: string): void => {
    const userMessage = `Assinatura confirmada, ${user.username}! Sua senha provisória é ${provisionalPassword}. Acesse o player para assistir. (E-mail de demonstração para ${user.email}).`;
    const adminMessage = `Novo assinante ativado: [Usuário: ${user.username}]`;

    console.log(`[SIMULAÇÃO DE E-MAIL PARA USUÁRIO]: ${userMessage}`);
    console.log(`[SIMULAÇÃO DE E-MAIL PARA ADMIN]: ${adminMessage}`);
  }
};
