import db from '../db.js';
import bcrypt from "bcrpyt";

class Admin {


//login
static login = async (username, passwordAttempt) => {
	const foundUser = await db.query(
		`
        SELECT
            username,
            password
        FROM
            users
        WHERE
            username = $1
            `,
		[username],
	);

	if (!foundUser) {
		throw new Error("Incorrect username/password");
	} else {
		const hashedPassword = userData.password;
		const isCorrectPassword = await bcrypt.comparePassword(hashedPassword, passwordAttempt);
		if (!isCorrectPassword) {
			throw new Error("Incorrect username/password");
		} else {
			//return an auth token
		}
	}
};

//regster

//update

}

export default Admin;
