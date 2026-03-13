import 'dotenv/config';
import { callMistral } from '../services/mistral.service.js';

export async function getPrompt(req, res, next) {
  try {
    //Récupère le prompt
    const prompt = req.body.prompt;
    // Utilisation du service d'appel à l'API Mistral
    // pour récupérer la requête
    const text = await callMistral([
      {
        role: 'user',
        content: prompt,
      },
    ]);
    return res.json({ text });
  } catch (error) {
    next(error);
  }
}