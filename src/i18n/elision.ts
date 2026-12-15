/** « de » + nom de ville, élidé devant une voyelle : « d’Agadir », « d’Essaouira », « de Rabat ». */
export const deVille = (c: string) => (/^[AEIOUÉÈÊÂÎaeiouéèêâî]/.test(c) ? `d’${c}` : `de ${c}`)
