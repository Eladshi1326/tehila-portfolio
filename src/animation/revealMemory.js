// זוכר אילו ריבועים כבר עלו פעם אחת בביקור הזה,
// כדי שבחזרה לדף הבית הם לא יעלו שוב מההתחלה
const revealed = new Set();

export const wasRevealed = (id) => revealed.has(id);
export const markRevealed = (id) => revealed.add(id);
