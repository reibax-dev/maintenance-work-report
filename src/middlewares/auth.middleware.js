
import jwt from "jsonwebtoken";
import {env } from "../config/env.js";
import {HttpError } from "../utils/httpError.js";

const getToken = (req) => {
    const authorization = req.headers.authorization;
    if ( authorization?.starstsWith( "Bearer")) {
        return authorization.split(" ") [1];
    }
    return req.cookies?.token;
};




