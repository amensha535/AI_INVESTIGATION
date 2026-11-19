import { randomBytes } from 'node:crypto';
import { env } from '../config/env.js';
export function session(req,res,next){let id=req.signedCookies?.mystery_session;if(!id||!/^[a-f0-9]{64}$/.test(id))id=randomBytes(32).toString('hex');res.cookie('mystery_session',id,{signed:true,httpOnly:true,secure:env.NODE_ENV==='production',sameSite:env.NODE_ENV==='production'?'none':'lax',maxAge:30*24*60*60*1000,path:'/'});req.ownerSessionId=id;next();}
