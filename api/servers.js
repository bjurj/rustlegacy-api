export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json([
    {
      "name": "Rustlegacy.org",
      "ip": "147.185.221.23",
      "port": 6702,
      "players": 0,
      "maxPlayers": 100
    },
    {
      "name": "Rustuj.cz Vanilla",
      "ip": "ms.rustuj.cz",
      "port": 28025,
      "players": 0,
      "maxPlayers": 100
    }
  ]);
}
