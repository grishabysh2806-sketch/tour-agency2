import { Language } from "../types";

export const generateTripIdea = async (mood: string, lang: Language): Promise<string> => {
  return lang === 'en' 
    ? "AI services are currently disabled." 
    : "Сервисы ИИ временно отключены.";
};