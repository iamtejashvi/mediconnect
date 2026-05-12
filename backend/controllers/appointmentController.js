const db = require("../db");

exports.bookAppointment = (req, res) => {

    const {
        user_id,
        doctor_id,
        appointment_date,
        appointment_time
    } = req.body;

    const sql = `
        INSERT INTO appointments
        (
            user_id,
            doctor_id,
            appointment_date,
            appointment_time
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            user_id,
            doctor_id,
            appointment_date,
            appointment_time
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Appointment booking failed ❌"
                });
            }

            res.status(201).json({
                message: "Appointment booked successfully ✅"
            });
        }
    );
};