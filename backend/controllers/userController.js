const db = require("../db");

exports.registerUser = (req, res) => {

    const { name, email, password, role } = req.body;

    const sql = `
        INSERT INTO users (name, email, password, role)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, password, role],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Registration failed"
                });
            }

            res.status(201).json({
                message: "User registered successfully ✅"
            });
        }
    );
};
exports.loginUser = (req, res) => {

    const { email, password } = req.body;

    const sql = `
        SELECT * FROM users
        WHERE email = ? AND password = ?
    `;

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Login failed ❌"
                });
            }

            if (result.length > 0) {

                res.status(200).json({
                    message: "Login successful ✅",
                    user: result[0]
                });

            } else {

                res.status(401).json({
                    message: "Invalid email or password ❌"
                });
            }
        }
    );
};