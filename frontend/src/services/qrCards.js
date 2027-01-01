export function scannedCard(code, classId) {
  try {
    const payload = JSON.parse(code.data);
    if (payload.app !== 'classpulse' || payload.class_id !== classId || !payload.student_id) return null;

    const { topLeftCorner, topRightCorner } = code.location;
    const angleRadians = Math.atan2(
      topRightCorner.y - topLeftCorner.y,
      topRightCorner.x - topLeftCorner.x,
    );
    const quarterTurns = Math.round(angleRadians / (Math.PI / 2));

    // Reverse the card's rotation to identify the answer, then wrap it into 0–3.
    const optionIndex = ((-quarterTurns % 4) + 4) % 4;
    return { student_id: payload.student_id, option: optionIndex };
  } catch {
    return null;
  }
}
