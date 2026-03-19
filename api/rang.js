export default function handler(req, res) {
    const { user, messages, rank } = req.query;

    if (!user || !messages || !rank) {
        return res.status(200).send("Fehler: Daten konnten nicht geladen werden.");
    }

    res.status(200).send(`${user}, du hast bereits ${messages} Nachrichten geschrieben und belegst damit Platz #${rank} im Chat-Ranking! 🏆`);
}
