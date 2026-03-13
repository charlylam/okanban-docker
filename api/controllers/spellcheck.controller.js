import 'dotenv/config';
import { callMistral } from '../services/mistral.service.js';

export async function getSpellcheck(req, res, next) {
  try {
    const text = req.body.text;

    const correctedText = await callMistral([
  {
    role: "system",
    content: "Corrige uniquement les fautes d'orthographe du texte et renvoie uniquement le texte corrigé."
  },
  {
    role: "user",
    content: text
  }
    ]);
    return res.json({ text: correctedText });
  } catch (error) {
    next(error);
  }
}