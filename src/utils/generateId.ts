// Esta función crea un ID único aleatorio combinando números y la fecha actual
export const generateCustomId = (): string => {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
};