import type { TaskPriority, TicketPriority } from "@/types";

export function shouldNotifyAdminForUrgentTicket(priority: TicketPriority) {
  return priority === "URGENT";
}

export function shouldCreateDueDateNotification(dueDateLabel: string) {
  return ["Hoje", "Amanhã"].includes(dueDateLabel);
}

export function completionActivity(title: string) {
  return `Tarefa ${title} foi concluída e registrada no histórico.`;
}

export function priorityWeight(priority: TaskPriority | TicketPriority) {
  return { LOW: 1, MEDIUM: 2, HIGH: 3, URGENT: 4 }[priority];
}
