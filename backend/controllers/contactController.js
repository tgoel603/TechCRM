const db = require("../config/db");
const transporter = require("../config/mail");

const submitContactForm = async (req, res) => {

    try {

        const {
            full_name,
            email,
            phone,
            company,
            subject,
            message
        } = req.body;

        // Validation

        if (
            !full_name ||
            !email ||
            !subject ||
            !message
        ) {

            return res.status(400).json({

                success: false,
                message: "Please fill all required fields."

            });

        }

        // Save into MySQL

        const sql = `
        INSERT INTO contact_requests
        (
            full_name,
            email,
            phone,
            company,
            subject,
            message
        )
        VALUES (?,?,?,?,?,?)
        `;

        db.query(
            sql,
            [
                full_name,
                email,
                phone,
                company,
                subject,
                message
            ],
            async (err, result) => {

                if (err) {

                    console.log(err);

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }

                // Send Email

              try {

    await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to: process.env.EMAIL_USER,

        subject: "📩 New Contact Form Submission",

        html: `
            <h2>New Contact Form</h2>
            <hr>

            <p><strong>Name :</strong> ${full_name}</p>
            <p><strong>Email :</strong> ${email}</p>
            <p><strong>Phone :</strong> ${phone}</p>
            <p><strong>company :</strong> ${company}</p>
            <p><strong>Subject :</strong> ${subject}</p>
            <p><strong>Message :</strong></p>
            <p>${message}</p>
        `

    });

    console.log("✅ Mail Sent Successfully");

} catch (mailError) {

    console.log("❌ Mail Error:");
    console.log(mailError);

}


                return res.status(200).json({

                    success: true,

                    message: "Message Sent Successfully"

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

};

module.exports = {

    submitContactForm

};