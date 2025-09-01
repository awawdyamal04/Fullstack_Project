const sqlite3 = require("sqlite3").verbose();

let dbPath = null;

exports.setDbPath = (path) => {
  dbPath = path;
};

exports.getTables = () => {
  return new Promise((resolve, reject) => {
    if (!dbPath) {
      return reject(new Error("No database uploaded"));
    }

    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
      if (err) return reject(err);
    });

    db.all(
      "SELECT name FROM sqlite_master WHERE type='table';",
      (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows.map((r) => r.name));
        }
        db.close();
      }
    );
  });
};
