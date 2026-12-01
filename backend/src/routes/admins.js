import express from "express";
import brcypt from "bcrypt";
import Admin from "../models/admin";

//create a db

const router = express.Router();

// LOGIN
router.get("/login", (req, res, next) => {
	const userData = req.body;
	const loginAttempt = Admin.login(userData);
	console.log(loginAttempt);
	loginAttempt.error ? res.status(301).send(loginAttempt) : res.status(200).send(loginAttempt);
	next();
});

export default router;
