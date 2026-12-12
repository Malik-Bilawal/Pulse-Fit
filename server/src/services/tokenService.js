'use strict';

const jwt = require('jsonwebtoken');
const config = require('../config/env');

function signToken(userId) {
  return jwt.sign({ sub: String(userId) }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
    issuer: 'pulsefit',
  });
}

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    maxAge: config.cookieMaxAgeMs,
    path: '/',
  };
}

function setAuthCookie(res, token) {
  res.cookie(config.cookieName, token, cookieOptions());
}

function clearAuthCookie(res) {
  res.clearCookie(config.cookieName, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    path: '/',
  });
}

module.exports = { signToken, setAuthCookie, clearAuthCookie };
