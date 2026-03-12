import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';
import fs from "fs";

let db: Database | null = null;

export async function getDb(): Promise<Database> {
  if (!db) {
    db = await open({
      filename: './kiotalk.db',
      driver: sqlite3.Database,
    });

    // 데이터가 있는지 확인
    const count = await db.get('SELECT count(*) as count FROM menu');


    if (count.count === 0) {
      const sqlPath = path.join(process.cwd(), '/app/db/sql/menu.sql');
      const sql = fs.readFileSync(sqlPath, 'utf8');
      await db.exec(sql); // .sql 파일의 INSERT 문 실행
      console.log("Database initialized with menu.sql");
    }
    // 외래 키 활성화 (관계를 사용하는 쿼리를 위해 필수)
    await db.get('PRAGMA foreign_keys = ON');
  }
  return db;
}