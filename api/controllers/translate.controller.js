import 'dotenv/config';
import { callMistral } from '../services/mistral.service.js';

export async function getTranslate(req, res, next) {
  try {
    const { text, lang } = req.body;

    const translatedText = await callMistral([
      {
        role: "system",
        content:
          `Tu es un traducteur. Traduis le texte en ${lang}. ` +
          `Réponds uniquement avec la traduction, sans explication, sans guillemets.`,
      },
      {
        role: "user",
        content: text,
      },
    ]);
    return res.json({ text: translatedText });
  } catch (error) {
    next(error);
  }
}