const db = require("../config/db");
const transporter = require("../config/mail");

const bookDemo = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            role,
            date,
            time
        } = req.body;

        if (
            !name ||
            !email ||
            !phone ||
            !role ||
            !date ||
            !time
        ) {

            return res.status(400).json({

                success: false,
                message: "Please fill all fields"

            });

        }

       const sql = `
INSERT INTO demo_bookings
(
    full_name,
    email,
    phone,
    role,
    demo_date,
    demo_time
)
VALUES (?,?,?,?,?,?)
`;

        db.query(

            sql,

            [
                name,
                email,
                phone,
                role,
                date,
                time
            ],

            async (err) => {

                if (err) {

                    console.log(err);

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }

                try {

                    await transporter.sendMail({

                        from: process.env.EMAIL_USER,

                        to: process.env.EMAIL_USER,

                        subject: "📅 New Demo Booking",

                        html: `

                        <h2>New Demo Booking</h2>

                        <p><b>Name :</b> ${name}</p>

                        <p><b>Email :</b> ${email}</p>

                        <p><b>Phone :</b> ${phone}</p>

                        <p><b>Role :</b> ${role}</p>

                        <p><b>Date :</b> ${date}</p>

                        <p><b>Time :</b> ${time}</p>

                        `

                    });

                }

                catch (mailError) {

                    console.log("MAIL ERROR =>", mailError);

                }

                return res.status(200).json({

                    success: true,

                    message: "Demo Booked Successfully"

                });

            }

        );

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

}

module.exports = {

    bookDemo

};