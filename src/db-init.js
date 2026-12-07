require('dotenv').config();
const {Pool}=require('pg');
const bcrypt=require('bcrypt');
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='false'?false:{rejectUnauthorized:false}});
(async()=>{
 await pool.query(`
 CREATE TABLE IF NOT EXISTS users(id BIGSERIAL PRIMARY KEY,username VARCHAR(32) UNIQUE NOT NULL,password_hash TEXT NOT NULL,role VARCHAR(12) NOT NULL DEFAULT 'admin',created_at TIMESTAMPTZ DEFAULT NOW());
 CREATE TABLE IF NOT EXISTS competitions(id BIGSERIAL PRIMARY KEY,name VARCHAR(90) NOT NULL,season VARCHAR(30) NOT NULL,format VARCHAR(80) NOT NULL DEFAULT 'custom',access_key_hash CHAR(64) NOT NULL,created_by BIGINT REFERENCES users(id),created_at TIMESTAMPTZ DEFAULT NOW());
 CREATE TABLE IF NOT EXISTS competition_state(competition_id BIGINT PRIMARY KEY REFERENCES competitions(id) ON DELETE CASCADE,snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,revision BIGINT NOT NULL DEFAULT 1,updated_by BIGINT REFERENCES users(id),updated_at TIMESTAMPTZ DEFAULT NOW());
 CREATE TABLE IF NOT EXISTS match_audits(id BIGSERIAL PRIMARY KEY,competition_id BIGINT NOT NULL REFERENCES competitions(id) ON DELETE CASCADE,match_id VARCHAR(100) NOT NULL,match_data JSONB NOT NULL,sha256 CHAR(64) NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW(),UNIQUE(competition_id,match_id));
 CREATE INDEX IF NOT EXISTS match_audits_competition_idx ON match_audits(competition_id,id);
 `);
 if(process.env.ADMIN_PASSWORD){const u=process.env.ADMIN_USERNAME||'admin',p=process.env.ADMIN_PASSWORD;if(!/^[a-zA-Z0-9_]{3,32}$/.test(u)||p.length<10||p.length>72)throw Error('Credenciales de administrador no válidas.');await pool.query("INSERT INTO users(username,password_hash,role) VALUES($1,$2,'admin') ON CONFLICT(username) DO NOTHING",[u,await bcrypt.hash(p,12)]);}
 console.log('Esquema de Soccer Simulator 2026 preparado.');
})().catch(e=>{console.error(e);process.exit(1)}).finally(()=>pool.end());
