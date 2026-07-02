export async function emotionalSpendingAgent(text, emotion) {
  const purchaseKeywords = ["buy", "purchase", "order", "get a new", "want a new", "want to buy"];
  
  const isPurchaseIntent = purchaseKeywords.some((kw) => text.includes(kw));
  
  if (isPurchaseIntent) {
    const distressedEmotions = ["Stress", "Sad", "Angry", "Excited"];
    if (distressedEmotions.includes(emotion)) {
      return {
        agent: "Emotional Spending Detector",
        reply: `You sound ${emotion.toLowerCase()}. Would you like to wait one day before making this purchase?`,
      };
    }
  }

  return null;
}
